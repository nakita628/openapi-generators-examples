import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AliasContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals(['KIND_UNSPECIFIED', 'FIXED', 'MOVABLE', 'OTHER']).annotate({
      description: 'The alias kind.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The alias name.' })),
}).annotate({ description: 'An alias to a repo revision.' })

export type AliasContext = Schema.Schema.Type<typeof AliasContextSchema>

export const AnalysisCompletedSchema = Schema.Struct({
  analysisType: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
})

export type AnalysisCompleted = Schema.Schema.Type<typeof AnalysisCompletedSchema>

export const ArtifactSchema = Schema.Struct({
  checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
    }),
  ),
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
    }),
  ),
}).annotate({ description: 'Artifact describes a build product.' })

export type Artifact = Schema.Schema.Type<typeof ArtifactSchema>

export const ArtifactHashesSchema = Schema.Struct({
  sha256: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Defines a hash object for use in Materials and Products.' })

export type ArtifactHashes = Schema.Schema.Type<typeof ArtifactHashesSchema>

export const ArtifactRuleSchema = Schema.Struct({
  artifactRule: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'Defines an object to declare an in-toto artifact rule' })

export type ArtifactRule = Schema.Schema.Type<typeof ArtifactRuleSchema>

export const JustificationSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional details on why this justification was chosen.',
    }),
  ),
  justificationType: Schema.optionalKey(
    Schema.Literals([
      'JUSTIFICATION_TYPE_UNSPECIFIED',
      'COMPONENT_NOT_PRESENT',
      'VULNERABLE_CODE_NOT_PRESENT',
      'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH',
      'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY',
      'INLINE_MITIGATIONS_ALREADY_EXIST',
    ]).annotate({ description: 'The justification type for this vulnerability.' }),
  ),
}).annotate({
  description:
    'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
})

export type Justification = Schema.Schema.Type<typeof JustificationSchema>

export const RelatedUrlSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label to describe usage of the URL.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specific URL associated with the resource.' }),
  ),
}).annotate({ description: 'Metadata for any related URL information.' })

export type RelatedUrl = Schema.Schema.Type<typeof RelatedUrlSchema>

export const RemediationSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Contains a comprehensive human-readable discussion of the remediation.',
    }),
  ),
  remediationType: Schema.optionalKey(
    Schema.Literals([
      'REMEDIATION_TYPE_UNSPECIFIED',
      'MITIGATION',
      'NO_FIX_PLANNED',
      'NONE_AVAILABLE',
      'VENDOR_FIX',
      'WORKAROUND',
    ]).annotate({ description: 'The type of remediation that can be applied.' }),
  ),
  remediationUri: Schema.optionalKey(
    RelatedUrlSchema.annotate({ description: 'Contains the URL where to obtain the remediation.' }),
  ),
}).annotate({
  description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
})

export type Remediation = Schema.Schema.Type<typeof RemediationSchema>

export const AssessmentSchema = Schema.Struct({
  cve: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
    }),
  ),
  impacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Contains information about the impact of this vulnerability, this will change with time.',
    }),
  ),
  justification: Schema.optionalKey(
    JustificationSchema.annotate({
      description:
        'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of this Vex.' }),
  ),
  relatedUris: Schema.optionalKey(
    Schema.Array(RelatedUrlSchema).annotate({
      description:
        'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
    }),
  ),
  remediations: Schema.optionalKey(
    Schema.Array(RemediationSchema).annotate({
      description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A one sentence description of this Vex.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'AFFECTED',
      'NOT_AFFECTED',
      'FIXED',
      'UNDER_INVESTIGATION',
    ]).annotate({ description: 'Provides the state of this Vulnerability assessment.' }),
  ),
}).annotate({
  description:
    'Assessment provides all information that is related to a single vulnerability for this product.',
})

export type Assessment = Schema.Schema.Type<typeof AssessmentSchema>

export const SignatureSchema = Schema.Struct({
  publicKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
    }),
  ),
}).annotate({
  description:
    'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
})

export type Signature = Schema.Schema.Type<typeof SignatureSchema>

export const GenericSignedAttestationSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.Literals(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON']).annotate({
      description:
        'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
    }),
  ),
  serializedPayload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
    }),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(SignatureSchema).annotate({
      description:
        'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
    }),
  ),
}).annotate({
  description:
    'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
})

export type GenericSignedAttestation = Schema.Schema.Type<typeof GenericSignedAttestationSchema>

export const PgpSignedAttestationSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.Literals(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON']).annotate({
      description:
        'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
    }),
  ),
  pgpKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
    }),
  ),
}).annotate({
  description:
    'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
})

export type PgpSignedAttestation = Schema.Schema.Type<typeof PgpSignedAttestationSchema>

export const AttestationSchema = Schema.Struct({
  genericSignedAttestation: Schema.optionalKey(GenericSignedAttestationSchema),
  pgpSignedAttestation: Schema.optionalKey(
    PgpSignedAttestationSchema.annotate({ description: 'A PGP signed attestation.' }),
  ),
}).annotate({
  description:
    'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
})

export type Attestation = Schema.Schema.Type<typeof AttestationSchema>

export const HintSchema = Schema.Struct({
  humanReadableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The human readable name of this attestation authority, for example "qa".',
    }),
  ),
}).annotate({
  description:
    'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
})

export type Hint = Schema.Schema.Type<typeof HintSchema>

export const AuthoritySchema = Schema.Struct({
  hint: Schema.optionalKey(
    HintSchema.annotate({ description: 'Hint hints at the purpose of the attestation authority.' }),
  ),
}).annotate({
  description:
    'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
})

export type Authority = Schema.Schema.Type<typeof AuthoritySchema>

export const FingerprintSchema = Schema.Struct({
  v1Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The layer ID of the final layer in the Docker image's v1 representation.",
    }),
  ),
  v2Blob: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The ordered list of v2 blobs that represent a given image.',
    }),
  ),
  v2Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
    }),
  ),
}).annotate({ description: 'A set of properties that uniquely identify a given Docker image.' })

export type Fingerprint = Schema.Schema.Type<typeof FingerprintSchema>

export const BasisSchema = Schema.Struct({
  fingerprint: Schema.optionalKey(
    FingerprintSchema.annotate({
      description: 'Required. Immutable. The fingerprint of the base image.',
    }),
  ),
  resourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
    }),
  ),
}).annotate({
  description:
    'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
})

export type Basis = Schema.Schema.Type<typeof BasisSchema>

export const BuildSignatureSchema = Schema.Struct({
  keyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.Literals(['KEY_TYPE_UNSPECIFIED', 'PGP_ASCII_ARMORED', 'PKIX_PEM']).annotate({
      description: 'The type of the key, either stored in `public_key` or referenced in `key_id`.',
    }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
    }),
  ),
}).annotate({ description: 'Message encapsulating the signature of the verified build.' })

export type BuildSignature = Schema.Schema.Type<typeof BuildSignatureSchema>

export const BuildSchema = Schema.Struct({
  builderVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Immutable. Version of the builder which produced this build.',
    }),
  ),
  signature: Schema.optionalKey(
    BuildSignatureSchema.annotate({
      description:
        'Signature of the build in occurrences pointing to this build note containing build details.',
    }),
  ),
}).annotate({
  description:
    "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
})

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const DeployableSchema = Schema.Struct({
  resourceUri: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. Resource URI for the artifact being deployed.',
    }),
  ),
}).annotate({ description: 'An artifact that can be deployed in some runtime.' })

export type Deployable = Schema.Schema.Type<typeof DeployableSchema>

export const DiscoverySchema = Schema.Struct({
  analysisKind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. Immutable. The kind of analysis that is handled by this discovery.',
    }),
  ),
}).annotate({
  description:
    "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
})

export type Discovery = Schema.Schema.Type<typeof DiscoverySchema>

export const SigningKeySchema = Schema.Struct({
  keyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'key_id is an identifier for the signing key.' }),
  ),
  keyScheme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
    }),
  ),
  publicKeyValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'This field contains the actual public key.' }),
  ),
}).annotate({
  description:
    'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
})

export type SigningKey = Schema.Schema.Type<typeof SigningKeySchema>

export const InTotoSchema = Schema.Struct({
  expectedCommand: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'This field contains the expected command used to perform the step.',
    }),
  ),
  expectedMaterials: Schema.optionalKey(
    Schema.Array(ArtifactRuleSchema).annotate({
      description:
        'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
    }),
  ),
  expectedProducts: Schema.optionalKey(Schema.Array(ArtifactRuleSchema)),
  signingKeys: Schema.optionalKey(
    Schema.Array(SigningKeySchema).annotate({
      description:
        'This field contains the public keys that can be used to verify the signatures on the step metadata.',
    }),
  ),
  stepName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field identifies the name of the step in the supply chain.',
    }),
  ),
  threshold: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
    }),
  ),
}).annotate({
  description:
    'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
})

export type InToto = Schema.Schema.Type<typeof InTotoSchema>

export const DigestSchema = Schema.Struct({
  algo: Schema.optionalKey(Schema.String.annotate({ description: '`SHA1`, `SHA512` etc.' })),
  digestBytes: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the digest.' })),
}).annotate({ description: 'Digest information.' })

export type Digest = Schema.Schema.Type<typeof DigestSchema>

export const VersionSchema = Schema.Struct({
  epoch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Used to correct mistakes in the version numbering scheme.',
    }),
  ),
  inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['VERSION_KIND_UNSPECIFIED', 'NORMAL', 'MINIMUM', 'MAXIMUM']).annotate({
      description: 'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required only when version kind is NORMAL. The main part of the version name.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The iteration of the package build from the above version.',
    }),
  ),
}).annotate({
  description: 'Version contains structured information about the version of a package.',
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const DistributionSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.Literals(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']).annotate({
      description:
        'The CPU architecture for which packages in this distribution channel were built.',
    }),
  ),
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The distribution channel-specific description of this package.',
    }),
  ),
  latestVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'The latest available version of this package in this distribution channel.',
    }),
  ),
  maintainer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A freeform string denoting the maintainer of this package.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The distribution channel-specific homepage for this package.',
    }),
  ),
}).annotate({
  description:
    "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
})

export type Distribution = Schema.Schema.Type<typeof DistributionSchema>

export const LicenseSchema = Schema.Struct({
  comments: Schema.optionalKey(Schema.String.annotate({ description: 'Comments' })),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
    }),
  ),
}).annotate({ description: 'License information.' })

export type License = Schema.Schema.Type<typeof LicenseSchema>

export const PackageSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.Literals(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']).annotate({
      description:
        'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
    }),
  ),
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this package.' }),
  ),
  digest: Schema.optionalKey(
    Schema.Array(DigestSchema).annotate({
      description:
        'Hash value, typically a file digest, that allows unique identification a specific package.',
    }),
  ),
  distribution: Schema.optionalKey(
    Schema.Array(DistributionSchema).annotate({
      description: 'The various channels by which a package is distributed.',
    }),
  ),
  license: Schema.optionalKey(
    LicenseSchema.annotate({
      description: 'Licenses that have been declared by the authors of the package.',
    }),
  ),
  maintainer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A freeform text denoting the maintainer of this package.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Immutable. The name of the package.' }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The homepage for this package.' }),
  ),
  version: Schema.optionalKey(
    VersionSchema.annotate({ description: 'The version of the package.' }),
  ),
}).annotate({ description: 'Package represents a particular package version.' })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const DocumentNoteSchema = Schema.Struct({
  dataLicence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
    }),
  ),
  spdxVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
    }),
  ),
}).annotate({
  description:
    'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
})

export type DocumentNote = Schema.Schema.Type<typeof DocumentNoteSchema>

export const SBOMReferenceNoteSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
    }),
  ),
}).annotate({ description: 'The note representing an SBOM reference.' })

export type SBOMReferenceNote = Schema.Schema.Type<typeof SBOMReferenceNoteSchema>

export const FileNoteSchema = Schema.Struct({
  checksum: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Provide a unique identifier to match analysis information on each specific file in a package',
    }),
  ),
  fileType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'This field provides information about the type of file identified',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identify the full path and filename that corresponds to the file information in this section',
    }),
  ),
}).annotate({
  description:
    'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
})

export type FileNote = Schema.Schema.Type<typeof FileNoteSchema>

export const ExternalRefSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
      'CATEGORY_UNSPECIFIED',
      'SECURITY',
      'PACKAGE_MANAGER',
      'PERSISTENT_ID',
      'OTHER',
    ]).annotate({
      description:
        'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable information about the purpose and target of the reference',
    }),
  ),
  locator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: "Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)",
    }),
  ),
}).annotate({
  description:
    'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
})

export type ExternalRef = Schema.Schema.Type<typeof ExternalRefSchema>

export const PackageInfoNoteSchema = Schema.Struct({
  analyzed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
    }),
  ),
  attribution: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
    }),
  ),
  checksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
    }),
  ),
  copyright: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identify the copyright holders of the package, as well as any dates present',
    }),
  ),
  detailedDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A more detailed description of the package' }),
  ),
  downloadLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
    }),
  ),
  externalRefs: Schema.optionalKey(
    Schema.Array(ExternalRefSchema).annotate({ description: 'ExternalRef' }),
  ),
  filesLicenseInfo: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
    }),
  ),
  homePage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
    }),
  ),
  licenseDeclared: Schema.optionalKey(
    LicenseSchema.annotate({
      description: 'List the licenses that have been declared by the authors of the package',
    }),
  ),
  originator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of package: OS, MAVEN, GO, GO_STDLIB, etc.' }),
  ),
  summaryDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short description of the package' }),
  ),
  supplier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identify the actual distribution source for the package/directory identified in the SPDX file',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identify the full name of the package as given by the Package Originator',
    }),
  ),
  verificationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identify the version of the package' }),
  ),
}).annotate({
  description:
    'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
})

export type PackageInfoNote = Schema.Schema.Type<typeof PackageInfoNoteSchema>

export const RelationshipNoteSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The type of relationship between the source and target SPDX elements',
    }),
  ),
}).annotate({
  description:
    'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
})

export type RelationshipNote = Schema.Schema.Type<typeof RelationshipNoteSchema>

export const CVSSSchema = Schema.Struct({
  attackComplexity: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_COMPLEXITY_UNSPECIFIED',
      'ATTACK_COMPLEXITY_LOW',
      'ATTACK_COMPLEXITY_HIGH',
      'ATTACK_COMPLEXITY_MEDIUM',
    ]).annotate({ description: 'Defined in CVSS v3, CVSS v2' }),
  ),
  attackVector: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_VECTOR_UNSPECIFIED',
      'ATTACK_VECTOR_NETWORK',
      'ATTACK_VECTOR_ADJACENT',
      'ATTACK_VECTOR_LOCAL',
      'ATTACK_VECTOR_PHYSICAL',
    ]).annotate({
      description:
        'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
    }),
  ),
  authentication: Schema.optionalKey(
    Schema.Literals([
      'AUTHENTICATION_UNSPECIFIED',
      'AUTHENTICATION_MULTIPLE',
      'AUTHENTICATION_SINGLE',
      'AUTHENTICATION_NONE',
    ]).annotate({ description: 'Defined in CVSS v2' }),
  ),
  availabilityImpact: Schema.optionalKey(
    Schema.Literals([
      'IMPACT_UNSPECIFIED',
      'IMPACT_HIGH',
      'IMPACT_LOW',
      'IMPACT_NONE',
      'IMPACT_PARTIAL',
      'IMPACT_COMPLETE',
    ]).annotate({ description: 'Defined in CVSS v3, CVSS v2' }),
  ),
  baseScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The base score is a function of the base metric scores.' }),
  ),
  confidentialityImpact: Schema.optionalKey(
    Schema.Literals([
      'IMPACT_UNSPECIFIED',
      'IMPACT_HIGH',
      'IMPACT_LOW',
      'IMPACT_NONE',
      'IMPACT_PARTIAL',
      'IMPACT_COMPLETE',
    ]).annotate({ description: 'Defined in CVSS v3, CVSS v2' }),
  ),
  exploitabilityScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  impactScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  integrityImpact: Schema.optionalKey(
    Schema.Literals([
      'IMPACT_UNSPECIFIED',
      'IMPACT_HIGH',
      'IMPACT_LOW',
      'IMPACT_NONE',
      'IMPACT_PARTIAL',
      'IMPACT_COMPLETE',
    ]).annotate({ description: 'Defined in CVSS v3, CVSS v2' }),
  ),
  privilegesRequired: Schema.optionalKey(
    Schema.Literals([
      'PRIVILEGES_REQUIRED_UNSPECIFIED',
      'PRIVILEGES_REQUIRED_NONE',
      'PRIVILEGES_REQUIRED_LOW',
      'PRIVILEGES_REQUIRED_HIGH',
    ]).annotate({ description: 'Defined in CVSS v3' }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']).annotate({
      description: 'Defined in CVSS v3',
    }),
  ),
  userInteraction: Schema.optionalKey(
    Schema.Literals([
      'USER_INTERACTION_UNSPECIFIED',
      'USER_INTERACTION_NONE',
      'USER_INTERACTION_REQUIRED',
    ]).annotate({ description: 'Defined in CVSS v3' }),
  ),
}).annotate({
  description:
    'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
})

export type CVSS = Schema.Schema.Type<typeof CVSSSchema>

export const CVSSv3Schema = Schema.Struct({
  attackComplexity: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_COMPLEXITY_UNSPECIFIED',
      'ATTACK_COMPLEXITY_LOW',
      'ATTACK_COMPLEXITY_HIGH',
    ]),
  ),
  attackVector: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_VECTOR_UNSPECIFIED',
      'ATTACK_VECTOR_NETWORK',
      'ATTACK_VECTOR_ADJACENT',
      'ATTACK_VECTOR_LOCAL',
      'ATTACK_VECTOR_PHYSICAL',
    ]).annotate({
      description:
        'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
    }),
  ),
  availabilityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
  ),
  baseScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The base score is a function of the base metric scores.' }),
  ),
  confidentialityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
  ),
  exploitabilityScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  impactScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  integrityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
  ),
  privilegesRequired: Schema.optionalKey(
    Schema.Literals([
      'PRIVILEGES_REQUIRED_UNSPECIFIED',
      'PRIVILEGES_REQUIRED_NONE',
      'PRIVILEGES_REQUIRED_LOW',
      'PRIVILEGES_REQUIRED_HIGH',
    ]),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']),
  ),
  userInteraction: Schema.optionalKey(
    Schema.Literals([
      'USER_INTERACTION_UNSPECIFIED',
      'USER_INTERACTION_NONE',
      'USER_INTERACTION_REQUIRED',
    ]),
  ),
}).annotate({
  description:
    'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
})

export type CVSSv3 = Schema.Schema.Type<typeof CVSSv3Schema>

export const VulnerabilityLocationSchema = Schema.Struct({
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  package: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The package being described.' }),
  ),
  version: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'Required. The version of the package being described.',
    }),
  ),
}).annotate({ description: 'The location of the vulnerability.' })

export type VulnerabilityLocation = Schema.Schema.Type<typeof VulnerabilityLocationSchema>

export const DetailSchema = Schema.Struct({
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A vendor-specific description of this note.' }),
  ),
  fixedLocation: Schema.optionalKey(
    VulnerabilityLocationSchema.annotate({
      description: 'The fix for this specific package version.',
    }),
  ),
  isObsolete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
    }),
  ),
  maxAffectedVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'The max version of the package in which the vulnerability exists.',
    }),
  ),
  minAffectedVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'The min version of the package in which the vulnerability exists.',
    }),
  ),
  package: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The name of the package where the vulnerability was found.',
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of package; whether native or non native(ruby gems, node.js packages etc).',
    }),
  ),
  severityName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The severity (eg: distro assigned severity) for this vulnerability.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source from which the information in this Detail was obtained.',
    }),
  ),
  sourceUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the vendor of the product.' }),
  ),
}).annotate({
  description:
    'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
})

export type Detail = Schema.Schema.Type<typeof DetailSchema>

export const KnowledgeBaseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The KB name (generally of the form KB[0-9]+ i.e. KB123456).',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
    }),
  ),
})

export type KnowledgeBase = Schema.Schema.Type<typeof KnowledgeBaseSchema>

export const WindowsDetailSchema = Schema.Struct({
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the vulnerability.' }),
  ),
  fixingKbs: Schema.optionalKey(
    Schema.Array(KnowledgeBaseSchema).annotate({
      description:
        "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The name of the vulnerability.' }),
  ),
})

export type WindowsDetail = Schema.Schema.Type<typeof WindowsDetailSchema>

export const VulnerabilitySchema = Schema.Struct({
  cvssScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The CVSS score for this vulnerability.' }),
  ),
  cvssV2: Schema.optionalKey(
    CVSSSchema.annotate({ description: 'The full description of the CVSS for version 2.' }),
  ),
  cvssV3: Schema.optionalKey(
    CVSSv3Schema.annotate({ description: 'The full description of the CVSS for version 3.' }),
  ),
  cvssVersion: Schema.optionalKey(
    Schema.Literals(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']).annotate({
      description: 'CVSS version used to populate cvss_score and severity.',
    }),
  ),
  cwe: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(DetailSchema).annotate({
      description:
        'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'MINIMAL',
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]).annotate({ description: 'Note provider assigned impact of the vulnerability.' }),
  ),
  sourceUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
    }),
  ),
  windowsDetails: Schema.optionalKey(
    Schema.Array(WindowsDetailSchema).annotate({
      description:
        "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
    }),
  ),
}).annotate({
  description: 'Vulnerability provides metadata about a security vulnerability in a Note.',
})

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const ProductSchema = Schema.Struct({
  genericUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the product.' })),
}).annotate({
  description: 'Product contains information about a product and how to uniquely identify it.',
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const PublisherSchema = Schema.Struct({
  issuingAuthority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name of the publisher. Examples: 'Google', 'Google Cloud Platform'.",
    }),
  ),
  publisherNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
    }),
  ),
}).annotate({ description: 'Publisher contains information about the publisher of this Note.' })

export type Publisher = Schema.Schema.Type<typeof PublisherSchema>

export const VulnerabilityAssessmentNoteSchema = Schema.Struct({
  assessment: Schema.optionalKey(
    AssessmentSchema.annotate({
      description: 'Represents a vulnerability assessment for the product.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of this Vex.' }),
  ),
  product: Schema.optionalKey(
    ProductSchema.annotate({ description: 'The product affected by this vex.' }),
  ),
  publisher: Schema.optionalKey(
    PublisherSchema.annotate({ description: 'Publisher details of this Note.' }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A one sentence description of this Vex.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the note. E.g. `Vex-Debian-11.4`' }),
  ),
}).annotate({
  description:
    "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
})

export type VulnerabilityAssessmentNote = Schema.Schema.Type<
  typeof VulnerabilityAssessmentNoteSchema
>

export const NoteSchema = Schema.Struct({
  attestationAuthority: Schema.optionalKey(
    AuthoritySchema.annotate({ description: 'A note describing an attestation role.' }),
  ),
  baseImage: Schema.optionalKey(
    BasisSchema.annotate({ description: 'A note describing a base image.' }),
  ),
  build: Schema.optionalKey(
    BuildSchema.annotate({
      description: 'A note describing build provenance for a verifiable build.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this note was created. This field can be used as a filter in list requests.',
    }),
  ),
  deployable: Schema.optionalKey(
    DeployableSchema.annotate({ description: 'A note describing something that can be deployed.' }),
  ),
  discovery: Schema.optionalKey(
    DiscoverySchema.annotate({
      description: 'A note describing the initial analysis of a resource.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time of expiration for this note. Empty if note does not expire.',
    }),
  ),
  intoto: Schema.optionalKey(
    InTotoSchema.annotate({ description: 'A note describing an in-toto link.' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. The type of analysis. This field can be used as a filter in list requests.',
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of this note.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
    }),
  ),
  package: Schema.optionalKey(
    PackageSchema.annotate({
      description: 'A note describing a package hosted by various package managers.',
    }),
  ),
  relatedNoteNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Other notes related to this note.' }),
  ),
  relatedUrl: Schema.optionalKey(
    Schema.Array(RelatedUrlSchema).annotate({ description: 'URLs associated with this note.' }),
  ),
  sbom: Schema.optionalKey(
    DocumentNoteSchema.annotate({ description: 'A note describing a software bill of materials.' }),
  ),
  sbomReference: Schema.optionalKey(
    SBOMReferenceNoteSchema.annotate({ description: 'A note describing an SBOM reference.' }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A one sentence description of this note.' }),
  ),
  spdxFile: Schema.optionalKey(
    FileNoteSchema.annotate({ description: 'A note describing an SPDX File.' }),
  ),
  spdxPackage: Schema.optionalKey(
    PackageInfoNoteSchema.annotate({ description: 'A note describing an SPDX Package.' }),
  ),
  spdxRelationship: Schema.optionalKey(
    RelationshipNoteSchema.annotate({ description: 'A note describing an SPDX File.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
    }),
  ),
  vulnerability: Schema.optionalKey(
    VulnerabilitySchema.annotate({ description: 'A note describing a package vulnerability.' }),
  ),
  vulnerabilityAssessment: Schema.optionalKey(
    VulnerabilityAssessmentNoteSchema.annotate({
      description: 'A note describing a vulnerability assessment.',
    }),
  ),
}).annotate({ description: 'A type of analysis that can be done for a resource.' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const BatchCreateNotesRequestSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.Record(Schema.String, NoteSchema).annotate({
      description:
        'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
    }),
  ),
}).annotate({ description: 'Request to create notes in batch.' })

export type BatchCreateNotesRequest = Schema.Schema.Type<typeof BatchCreateNotesRequestSchema>

export const BatchCreateNotesResponseSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.Array(NoteSchema).annotate({ description: 'The notes that were created.' }),
  ),
}).annotate({ description: 'Response for creating notes in batch.' })

export type BatchCreateNotesResponse = Schema.Schema.Type<typeof BatchCreateNotesResponseSchema>

export const DetailsSchema = Schema.Struct({
  attestation: Schema.optionalKey(
    AttestationSchema.annotate({ description: 'Required. Attestation for the resource.' }),
  ),
}).annotate({ description: 'Details of an attestation occurrence.' })

export type Details = Schema.Schema.Type<typeof DetailsSchema>

export const CommandSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Command-line arguments used when executing this command.',
    }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Working directory (relative to project source root) used when running this command.',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Environment variables set before running this command.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
    }),
  ),
  waitFor: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The ID(s) of the command(s) that this command depends on.',
    }),
  ),
}).annotate({ description: 'Command describes a step performed as part of the build pipeline.' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const ProjectRepoIdSchema = Schema.Struct({
  projectId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the project.' })),
  repoName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the repo. Leave empty for the default repo.',
    }),
  ),
}).annotate({
  description:
    'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
})

export type ProjectRepoId = Schema.Schema.Type<typeof ProjectRepoIdSchema>

export const RepoIdSchema = Schema.Struct({
  projectRepoId: Schema.optionalKey(
    ProjectRepoIdSchema.annotate({ description: 'A combination of a project ID and a repo name.' }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({ description: 'A server-assigned, globally unique identifier.' }),
  ),
}).annotate({ description: 'A unique identifier for a Cloud Repo.' })

export type RepoId = Schema.Schema.Type<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = Schema.Struct({
  aliasContext: Schema.optionalKey(
    AliasContextSchema.annotate({ description: 'An alias, which may be a branch or tag.' }),
  ),
  repoId: Schema.optionalKey(RepoIdSchema.annotate({ description: 'The ID of the repo.' })),
  revisionId: Schema.optionalKey(Schema.String.annotate({ description: 'A revision ID.' })),
}).annotate({
  description:
    'A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.',
})

export type CloudRepoSourceContext = Schema.Schema.Type<typeof CloudRepoSourceContextSchema>

export const GerritSourceContextSchema = Schema.Struct({
  aliasContext: Schema.optionalKey(
    AliasContextSchema.annotate({ description: 'An alias, which may be a branch or tag.' }),
  ),
  gerritProject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
    }),
  ),
  hostUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of a running Gerrit instance.' }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A revision (commit) ID.' }),
  ),
}).annotate({ description: 'A SourceContext referring to a Gerrit project.' })

export type GerritSourceContext = Schema.Schema.Type<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = Schema.Struct({
  revisionId: Schema.optionalKey(Schema.String.annotate({ description: 'Git commit hash.' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Git repository URL.' })),
}).annotate({
  description:
    'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
})

export type GitSourceContext = Schema.Schema.Type<typeof GitSourceContextSchema>

export const SourceContextSchema = Schema.Struct({
  cloudRepo: Schema.optionalKey(
    CloudRepoSourceContextSchema.annotate({
      description: 'A SourceContext referring to a revision in a Google Cloud Source Repo.',
    }),
  ),
  gerrit: Schema.optionalKey(
    GerritSourceContextSchema.annotate({
      description: 'A SourceContext referring to a Gerrit project.',
    }),
  ),
  git: Schema.optionalKey(
    GitSourceContextSchema.annotate({
      description: 'A SourceContext referring to any third party Git repo (e.g., GitHub).',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels with user defined metadata.',
    }),
  ),
}).annotate({
  description:
    'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
})

export type SourceContext = Schema.Schema.Type<typeof SourceContextSchema>

export const HashSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'GO_MODULE_H1', 'SHA512']).annotate({
      description: 'Required. The type of hash that was performed.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Required. The hash value.' })),
}).annotate({ description: 'Container message for hash values.' })

export type Hash = Schema.Schema.Type<typeof HashSchema>

export const FileHashesSchema = Schema.Struct({
  fileHash: Schema.optionalKey(
    Schema.Array(HashSchema).annotate({ description: 'Required. Collection of file hashes.' }),
  ),
}).annotate({
  description:
    'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
})

export type FileHashes = Schema.Schema.Type<typeof FileHashesSchema>

export const SourceSchema = Schema.Struct({
  additionalContexts: Schema.optionalKey(
    Schema.Array(SourceContextSchema).annotate({
      description:
        'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
    }),
  ),
  artifactStorageSourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If provided, the input binary artifacts for the build came from this location.',
    }),
  ),
  context: Schema.optionalKey(
    SourceContextSchema.annotate({
      description: 'If provided, the source code used for the build came from this location.',
    }),
  ),
  fileHashes: Schema.optionalKey(
    Schema.Record(Schema.String, FileHashesSchema).annotate({
      description:
        'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
    }),
  ),
}).annotate({ description: 'Source describes the location of the source used for the build.' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const BuildProvenanceSchema = Schema.Struct({
  buildOptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
    }),
  ),
  builderVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version string of the builder at the time this build was executed.',
    }),
  ),
  builtArtifacts: Schema.optionalKey(
    Schema.Array(ArtifactSchema).annotate({ description: 'Output of the build.' }),
  ),
  commands: Schema.optionalKey(
    Schema.Array(CommandSchema).annotate({ description: 'Commands requested by the build.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time at which the build was created.' }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time at which execution of the build was finished.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Unique identifier of the build.' }),
  ),
  logsUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI where any logs for this provenance were written.' }),
  ),
  projectId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the project.' })),
  sourceProvenance: Schema.optionalKey(
    SourceSchema.annotate({ description: 'Details of the Source input to the build.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time at which execution of the build was started.' }),
  ),
  triggerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trigger identifier if the build was triggered automatically; empty if not.',
    }),
  ),
}).annotate({
  description:
    'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
})

export type BuildProvenance = Schema.Schema.Type<typeof BuildProvenanceSchema>

export const GrafeasV1beta1BuildDetailsSchema = Schema.Struct({
  provenance: Schema.optionalKey(
    BuildProvenanceSchema.annotate({
      description: 'Required. The actual provenance for the build.',
    }),
  ),
  provenanceBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
    }),
  ),
}).annotate({ description: 'Details of a build occurrence.' })

export type GrafeasV1beta1BuildDetails = Schema.Schema.Type<typeof GrafeasV1beta1BuildDetailsSchema>

export const DeploymentSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address of the runtime element hosting this deployment.',
    }),
  ),
  config: Schema.optionalKey(
    Schema.String.annotate({ description: 'Configuration used to create this deployment.' }),
  ),
  deployTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Beginning of the lifetime of this deployment.',
    }),
  ),
  platform: Schema.optionalKey(
    Schema.Literals(['PLATFORM_UNSPECIFIED', 'GKE', 'FLEX', 'CUSTOM']).annotate({
      description: 'Platform hosting this deployment.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
    }),
  ),
  undeployTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'End of the lifetime of this deployment.' }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity of the user that triggered this deployment.' }),
  ),
}).annotate({ description: 'The period during which some deployable was active in a runtime.' })

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const GrafeasV1beta1DeploymentDetailsSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({ description: 'Required. Deployment history for the resource.' }),
  ),
}).annotate({ description: 'Details of a deployment occurrence.' })

export type GrafeasV1beta1DeploymentDetails = Schema.Schema.Type<
  typeof GrafeasV1beta1DeploymentDetailsSchema
>

export const LayerSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recovered arguments to the Dockerfile directive.' }),
  ),
  directive: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. The recovered Dockerfile directive used to construct this layer.',
    }),
  ),
}).annotate({ description: 'Layer holds metadata specific to a layer of a Docker image.' })

export type Layer = Schema.Schema.Type<typeof LayerSchema>

export const DerivedSchema = Schema.Struct({
  baseResourceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This contains the base image URL for the derived image occurrence.',
    }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of layers by which this image differs from the associated image basis.',
    }),
  ),
  fingerprint: Schema.optionalKey(
    FingerprintSchema.annotate({ description: 'Required. The fingerprint of the derived image.' }),
  ),
  layerInfo: Schema.optionalKey(
    Schema.Array(LayerSchema).annotate({
      description:
        'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
    }),
  ),
}).annotate({
  description:
    'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
})

export type Derived = Schema.Schema.Type<typeof DerivedSchema>

export const GrafeasV1beta1ImageDetailsSchema = Schema.Struct({
  derivedImage: Schema.optionalKey(
    DerivedSchema.annotate({
      description: 'Required. Immutable. The child image derived from the base image.',
    }),
  ),
}).annotate({ description: 'Details of an image occurrence.' })

export type GrafeasV1beta1ImageDetails = Schema.Schema.Type<typeof GrafeasV1beta1ImageDetailsSchema>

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

export const DiscoveredSchema = Schema.Struct({
  analysisCompleted: Schema.optionalKey(AnalysisCompletedSchema),
  analysisError: Schema.optionalKey(
    Schema.Array(StatusSchema).annotate({
      description:
        'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
    }),
  ),
  analysisStatus: Schema.optionalKey(
    Schema.Literals([
      'ANALYSIS_STATUS_UNSPECIFIED',
      'PENDING',
      'SCANNING',
      'FINISHED_SUCCESS',
      'COMPLETE',
      'FINISHED_FAILED',
      'FINISHED_UNSUPPORTED',
    ]).annotate({ description: 'The status of discovery for the resource.' }),
  ),
  analysisStatusError: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'When an error is encountered this will contain a LocalizedMessage under details to show to the user. The LocalizedMessage is output only and populated by the API.',
    }),
  ),
  continuousAnalysis: Schema.optionalKey(
    Schema.Literals(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'Whether the resource is continuously analyzed.',
    }),
  ),
  lastAnalysisTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last time continuous analysis was done for this resource. Deprecated, do not use.',
    }),
  ),
}).annotate({
  description: 'Provides information about the analysis status of a discovered resource.',
})

export type Discovered = Schema.Schema.Type<typeof DiscoveredSchema>

export const GrafeasV1beta1DiscoveryDetailsSchema = Schema.Struct({
  discovered: Schema.optionalKey(
    DiscoveredSchema.annotate({
      description: 'Required. Analysis status for the discovered resource.',
    }),
  ),
}).annotate({ description: 'Details of a discovery occurrence.' })

export type GrafeasV1beta1DiscoveryDetails = Schema.Schema.Type<
  typeof GrafeasV1beta1DiscoveryDetailsSchema
>

export const EnvelopeSignatureSchema = Schema.Struct({
  keyid: Schema.optionalKey(Schema.String),
  sig: Schema.optionalKey(Schema.String),
})

export type EnvelopeSignature = Schema.Schema.Type<typeof EnvelopeSignatureSchema>

export const EnvelopeSchema = Schema.Struct({
  payload: Schema.optionalKey(Schema.String),
  payloadType: Schema.optionalKey(Schema.String),
  signatures: Schema.optionalKey(Schema.Array(EnvelopeSignatureSchema)),
}).annotate({
  description:
    'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
})

export type Envelope = Schema.Schema.Type<typeof EnvelopeSchema>

export const LocationSchema = Schema.Struct({
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path from which we gathered that this package/version is installed.',
    }),
  ),
  version: Schema.optionalKey(
    VersionSchema.annotate({ description: 'Deprecated. The version installed at this location.' }),
  ),
}).annotate({
  description:
    "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const InstallationSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.Literals(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']).annotate({
      description:
        'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
      readOnly: true,
    }),
  ),
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
      readOnly: true,
    }),
  ),
  license: Schema.optionalKey(
    LicenseSchema.annotate({
      description: 'Licenses that have been declared by the authors of the package.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description:
        'All of the places within the filesystem versions of this package have been found.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Output only. The name of the installed package.',
      readOnly: true,
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    VersionSchema.annotate({
      description: 'Output only. The version of the package.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'This represents how a particular software package may be installed on a system.',
})

export type Installation = Schema.Schema.Type<typeof InstallationSchema>

export const GrafeasV1beta1PackageDetailsSchema = Schema.Struct({
  installation: Schema.optionalKey(
    InstallationSchema.annotate({ description: 'Required. Where the package was installed.' }),
  ),
}).annotate({ description: 'Details of a package occurrence.' })

export type GrafeasV1beta1PackageDetails = Schema.Schema.Type<
  typeof GrafeasV1beta1PackageDetailsSchema
>

export const GrafeasV1beta1IntotoSignatureSchema = Schema.Struct({
  keyid: Schema.optionalKey(Schema.String),
  sig: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'A signature object consists of the KeyID used and the signature itself.',
})

export type GrafeasV1beta1IntotoSignature = Schema.Schema.Type<
  typeof GrafeasV1beta1IntotoSignatureSchema
>

export const ByProductsSchema = Schema.Struct({
  customValues: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({
  description:
    'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
})

export type ByProducts = Schema.Schema.Type<typeof ByProductsSchema>

export const EnvironmentSchema = Schema.Struct({
  customValues: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
}).annotate({
  description:
    'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const GrafeasV1beta1IntotoArtifactSchema = Schema.Struct({
  hashes: Schema.optionalKey(ArtifactHashesSchema),
  resourceUri: Schema.optionalKey(Schema.String),
})

export type GrafeasV1beta1IntotoArtifact = Schema.Schema.Type<
  typeof GrafeasV1beta1IntotoArtifactSchema
>

export const LinkSchema = Schema.Struct({
  byproducts: Schema.optionalKey(
    ByProductsSchema.annotate({
      description:
        'ByProducts are data generated as part of a software supply chain step, but are not the actual result of the step.',
    }),
  ),
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
    }),
  ),
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({
      description:
        'This is a field that can be used to capture information about the environment. It is suggested for this field to contain information that details environment variables, filesystem information, and the present working directory. The recommended structure of this field is: "environment": { "custom_values": { "variables": "", "filesystem": "", "workdir": "", "": "..." } }',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Array(GrafeasV1beta1IntotoArtifactSchema).annotate({
      description:
        'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
    }),
  ),
  products: Schema.optionalKey(
    Schema.Array(GrafeasV1beta1IntotoArtifactSchema).annotate({
      description:
        'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
    }),
  ),
}).annotate({ description: 'This corresponds to an in-toto link.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const GrafeasV1beta1IntotoDetailsSchema = Schema.Struct({
  signatures: Schema.optionalKey(Schema.Array(GrafeasV1beta1IntotoSignatureSchema)),
  signed: Schema.optionalKey(LinkSchema),
}).annotate({
  description:
    'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
})

export type GrafeasV1beta1IntotoDetails = Schema.Schema.Type<
  typeof GrafeasV1beta1IntotoDetailsSchema
>

export const ResourceSchema = Schema.Struct({
  contentHash: Schema.optionalKey(
    HashSchema.annotate({
      description:
        'Deprecated, do not use. Use uri instead. The hash of the resource content. For example, the Docker digest.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
    }),
  ),
}).annotate({ description: 'An entity that can have metadata. For example, a Docker image.' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const DocumentOccurrenceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
    }),
  ),
  creatorComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
    }),
  ),
  creators: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
    }),
  ),
  documentComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
    }),
  ),
  externalDocumentRefs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Identify any external SPDX documents referenced within this SPDX document',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
    }),
  ),
  licenseListVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identify name of this document as designated by creator',
    }),
  ),
}).annotate({
  description:
    'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
})

export type DocumentOccurrence = Schema.Schema.Type<typeof DocumentOccurrenceSchema>

export const SbomReferenceIntotoPredicateSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of algorithm to digest of the contents of the SBOM.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the SBOM.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The mime type of the SBOM.' }),
  ),
  referrerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The person or system referring this predicate to the consumer.',
    }),
  ),
}).annotate({ description: 'A predicate which describes the SBOM being referenced.' })

export type SbomReferenceIntotoPredicate = Schema.Schema.Type<
  typeof SbomReferenceIntotoPredicateSchema
>

export const SubjectSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier to distinguish this artifact from others within the subject.',
    }),
  ),
}).annotate({
  description:
    'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
})

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const SbomReferenceIntotoPayloadSchema = Schema.Struct({
  _type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier for the schema of the Statement.' }),
  ),
  predicate: Schema.optionalKey(
    SbomReferenceIntotoPredicateSchema.annotate({
      description:
        'Additional parameters of the Predicate. Includes the actual data about the SBOM.',
    }),
  ),
  predicateType: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI identifying the type of the Predicate.' }),
  ),
  subject: Schema.optionalKey(
    Schema.Array(SubjectSchema).annotate({
      description:
        'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
    }),
  ),
}).annotate({
  description:
    'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
})

export type SbomReferenceIntotoPayload = Schema.Schema.Type<typeof SbomReferenceIntotoPayloadSchema>

export const SBOMReferenceOccurrenceSchema = Schema.Struct({
  payload: Schema.optionalKey(
    SbomReferenceIntotoPayloadSchema.annotate({
      description: 'The actual payload that contains the SBOM reference data.',
    }),
  ),
  payloadType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
    }),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(EnvelopeSignatureSchema).annotate({
      description: 'The signatures over the payload.',
    }),
  ),
}).annotate({
  description:
    'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
})

export type SBOMReferenceOccurrence = Schema.Schema.Type<typeof SBOMReferenceOccurrenceSchema>

export const FileOccurrenceSchema = Schema.Struct({
  attributions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field provides a place for the SPDX file creator to record any general comments about the file',
    }),
  ),
  contributors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'This field provides a place for the SPDX file creator to record file contributors',
    }),
  ),
  copyright: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identify the copyright holder of the file, as well as any dates present',
    }),
  ),
  filesLicenseInfo: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'This field contains the license information actually found in the file, if any',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identify any element in an SPDX document which may be referenced by other elements',
    }),
  ),
  licenseConcluded: Schema.optionalKey(
    LicenseSchema.annotate({
      description:
        'This field contains the license the SPDX file creator has concluded as governing the file or alternative values if the governing license cannot be determined',
    }),
  ),
  notice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
    }),
  ),
}).annotate({
  description:
    'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
})

export type FileOccurrence = Schema.Schema.Type<typeof FileOccurrenceSchema>

export const PackageInfoOccurrenceSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A place for the SPDX file creator to record any general comments about the package being described',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide the actual file name of the package, or path of the directory being treated as a package',
    }),
  ),
  homePage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uniquely identify any element in an SPDX document which may be referenced by other elements',
    }),
  ),
  licenseConcluded: Schema.optionalKey(
    LicenseSchema.annotate({
      description: 'package or alternative values, if the governing license cannot be determined',
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.',
      readOnly: true,
    }),
  ),
  sourceInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
    }),
  ),
  summaryDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A short description of the package',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Identify the full name of the package as given by the Package Originator',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Identify the version of the package',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
})

export type PackageInfoOccurrence = Schema.Schema.Type<typeof PackageInfoOccurrenceSchema>

export const RelationshipOccurrenceSchema = Schema.Struct({
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A place for the SPDX file creator to record any general comments about the relationship',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. The type of relationship between the source and target SPDX elements',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
})

export type RelationshipOccurrence = Schema.Schema.Type<typeof RelationshipOccurrenceSchema>

export const PackageIssueSchema = Schema.Struct({
  affectedLocation: Schema.optionalKey(
    VulnerabilityLocationSchema.annotate({
      description: 'Required. The location of the vulnerability.',
    }),
  ),
  effectiveSeverity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'MINIMAL',
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]).annotate({
      description:
        'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
      readOnly: true,
    }),
  ),
  fixedLocation: Schema.optionalKey(
    VulnerabilityLocationSchema.annotate({
      description: 'The location of the available fix for vulnerability.',
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of package (e.g. OS, MAVEN, GO).' }),
  ),
  severityName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
    }),
  ),
}).annotate({
  description:
    'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
})

export type PackageIssue = Schema.Schema.Type<typeof PackageIssueSchema>

export const VexAssessmentSchema = Schema.Struct({
  cve: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
    }),
  ),
  impacts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Contains information about the impact of this vulnerability, this will change with time.',
    }),
  ),
  justification: Schema.optionalKey(
    JustificationSchema.annotate({
      description:
        'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
    }),
  ),
  noteName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
    }),
  ),
  relatedUris: Schema.optionalKey(
    Schema.Array(RelatedUrlSchema).annotate({
      description:
        'Holds a list of references associated with this vulnerability item and assessment.',
    }),
  ),
  remediations: Schema.optionalKey(
    Schema.Array(RemediationSchema).annotate({
      description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'AFFECTED',
      'NOT_AFFECTED',
      'FIXED',
      'UNDER_INVESTIGATION',
    ]).annotate({ description: 'Provides the state of this Vulnerability assessment.' }),
  ),
}).annotate({
  description:
    'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
})

export type VexAssessment = Schema.Schema.Type<typeof VexAssessmentSchema>

export const GrafeasV1beta1VulnerabilityDetailsSchema = Schema.Struct({
  cvssScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
    }),
  ),
  cvssV2: Schema.optionalKey(
    CVSSSchema.annotate({ description: 'The cvss v2 score for the vulnerability.' }),
  ),
  cvssV3: Schema.optionalKey(
    CVSSSchema.annotate({ description: 'The cvss v3 score for the vulnerability.' }),
  ),
  cvssVersion: Schema.optionalKey(
    Schema.Literals(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']).annotate({
      description: 'Output only. CVSS version used to populate cvss_score and severity.',
    }),
  ),
  effectiveSeverity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'MINIMAL',
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]).annotate({
      description:
        'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
    }),
  ),
  longDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A detailed description of this vulnerability.',
    }),
  ),
  packageIssue: Schema.optionalKey(
    Schema.Array(PackageIssueSchema).annotate({
      description:
        'Required. The set of affected locations and their fixes (if available) within the associated resource.',
    }),
  ),
  relatedUrls: Schema.optionalKey(
    Schema.Array(RelatedUrlSchema).annotate({
      description: 'Output only. URLs related to this vulnerability.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'MINIMAL',
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]).annotate({
      description: 'Output only. The note provider assigned Severity of the vulnerability.',
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A one sentence description of this vulnerability.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of package; whether native or non native(ruby gems, node.js packages etc)',
    }),
  ),
  vexAssessment: Schema.optionalKey(VexAssessmentSchema),
}).annotate({ description: 'Details of a vulnerability Occurrence.' })

export type GrafeasV1beta1VulnerabilityDetails = Schema.Schema.Type<
  typeof GrafeasV1beta1VulnerabilityDetailsSchema
>

export const OccurrenceSchema = Schema.Struct({
  attestation: Schema.optionalKey(
    DetailsSchema.annotate({ description: 'Describes an attestation of an artifact.' }),
  ),
  build: Schema.optionalKey(
    GrafeasV1beta1BuildDetailsSchema.annotate({ description: 'Describes a verifiable build.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this occurrence was created.' }),
  ),
  deployment: Schema.optionalKey(
    GrafeasV1beta1DeploymentDetailsSchema.annotate({
      description: 'Describes the deployment of an artifact on a runtime.',
    }),
  ),
  derivedImage: Schema.optionalKey(
    GrafeasV1beta1ImageDetailsSchema.annotate({
      description: 'Describes how this resource derives from the basis in the associated note.',
    }),
  ),
  discovered: Schema.optionalKey(
    GrafeasV1beta1DiscoveryDetailsSchema.annotate({
      description: 'Describes when a resource was discovered.',
    }),
  ),
  envelope: Schema.optionalKey(
    EnvelopeSchema.annotate({ description: 'https://github.com/secure-systems-lab/dsse' }),
  ),
  installation: Schema.optionalKey(
    GrafeasV1beta1PackageDetailsSchema.annotate({
      description: 'Describes the installation of a package on the linked resource.',
    }),
  ),
  intoto: Schema.optionalKey(
    GrafeasV1beta1IntotoDetailsSchema.annotate({
      description: 'Describes a specific in-toto link.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
    }),
  ),
  noteName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
    }),
  ),
  remediation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of actions that can be taken to remedy the note.',
    }),
  ),
  resource: Schema.optionalKey(
    ResourceSchema.annotate({
      description: 'Required. Immutable. The resource for which the occurrence applies.',
    }),
  ),
  sbom: Schema.optionalKey(
    DocumentOccurrenceSchema.annotate({
      description: 'Describes a specific software bill of materials document.',
    }),
  ),
  sbomReference: Schema.optionalKey(
    SBOMReferenceOccurrenceSchema.annotate({
      description: 'Describes a specific SBOM reference occurrences.',
    }),
  ),
  spdxFile: Schema.optionalKey(
    FileOccurrenceSchema.annotate({ description: 'Describes a specific SPDX File.' }),
  ),
  spdxPackage: Schema.optionalKey(
    PackageInfoOccurrenceSchema.annotate({ description: 'Describes a specific SPDX Package.' }),
  ),
  spdxRelationship: Schema.optionalKey(
    RelationshipOccurrenceSchema.annotate({
      description: 'Describes a specific SPDX Relationship.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this occurrence was last updated.',
    }),
  ),
  vulnerability: Schema.optionalKey(
    GrafeasV1beta1VulnerabilityDetailsSchema.annotate({
      description: 'Describes a security vulnerability.',
    }),
  ),
}).annotate({ description: 'An instance of an analysis type that has been found on a resource.' })

export type Occurrence = Schema.Schema.Type<typeof OccurrenceSchema>

export const BatchCreateOccurrencesRequestSchema = Schema.Struct({
  occurrences: Schema.optionalKey(
    Schema.Array(OccurrenceSchema).annotate({
      description: 'Required. The occurrences to create. Max allowed length is 1000.',
    }),
  ),
}).annotate({ description: 'Request to create occurrences in batch.' })

export type BatchCreateOccurrencesRequest = Schema.Schema.Type<
  typeof BatchCreateOccurrencesRequestSchema
>

export const BatchCreateOccurrencesResponseSchema = Schema.Struct({
  occurrences: Schema.optionalKey(
    Schema.Array(OccurrenceSchema).annotate({ description: 'The occurrences that were created.' }),
  ),
}).annotate({ description: 'Response for creating occurrences in batch.' })

export type BatchCreateOccurrencesResponse = Schema.Schema.Type<
  typeof BatchCreateOccurrencesResponseSchema
>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const TimeSpanSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'End of time span.' })),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'Start of time span.' })),
}).annotate({ description: 'Start and end times for a build execution phase. Next ID: 3' })

export type TimeSpan = Schema.Schema.Type<typeof TimeSpanSchema>

export const VolumeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
    }),
  ),
}).annotate({
  description:
    'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const BuildStepSchema = Schema.Struct({
  allowExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    }),
  ),
  allowFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
    }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
    }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Return code from running the step.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
    }),
  ),
  pullTiming: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
    }),
  ),
  script: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
    }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
    }),
  ),
  timing: Schema.optionalKey(
    TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for executing this build step.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description:
        'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    }),
  ),
  waitFor: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
    }),
  ),
}).annotate({ description: 'A step in the build pipeline. Next ID: 20' })

export type BuildStep = Schema.Schema.Type<typeof BuildStepSchema>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = Schema.Struct({
  approvalRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
    }),
  ),
}).annotate({
  description: 'ApprovalConfig describes configuration for manual approval of a build.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = Schema.Struct({
  approvalTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the approval decision was made.',
      readOnly: true,
    }),
  ),
  approverAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
      readOnly: true,
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. An optional comment for this manual approval result.',
    }),
  ),
  decision: Schema.optionalKey(
    Schema.Literals(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED']).annotate({
      description: 'Required. The decision of this manual approval.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
    }),
  ),
}).annotate({
  description:
    'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema =
  Schema.Struct({
    artifactId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      }),
    ),
    repository: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
    version: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
  }).annotate({
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = Schema.Struct({
  packagePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the package.json. e.g. workspace/path/to/package',
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
    }),
  ),
}).annotate({
  description:
    'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'End of time span.' })),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'Start of time span.' })),
}).annotate({ description: 'Start and end times for a build execution phase.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema =
  Schema.Struct({
    location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      }),
    ),
    paths: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Path globs used to match files in the build's workspace.",
      }),
    ),
    timing: Schema.optionalKey(
      ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
        description: 'Output only. Stores timing information for pushing all artifact objects.',
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects =
  Schema.Schema.Type<
    typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema
  >

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema =
  Schema.Struct({
    paths: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      }),
    ),
    repository: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  }).annotate({
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = Schema.Struct({
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  mavenArtifacts: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema).annotate({
      description:
        "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  npmPackages: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema).annotate({
      description:
        "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  objects: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema.annotate({
      description:
        "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
    }),
  ),
  pythonPackages: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema).annotate({
      description:
        'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
    }),
  ),
}).annotate({
  description:
    'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = Schema.Struct({
  config: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema.annotate({
      description: 'Output only. Configuration for manual approval of this build.',
      readOnly: true,
    }),
  ),
  result: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema.annotate({
      description: 'Output only. Result of manual approval for this Build.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']).annotate(
      { description: "Output only. The state of this build's approval.", readOnly: true },
    ),
  ),
}).annotate({
  description: "BuildApproval describes a build's approval configuration, state, and result.",
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = Schema.Struct({
  envMap: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
    }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
    }),
  ),
}).annotate({
  description:
    'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = Schema.Struct({
  env: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
    }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
    }),
  ),
}).annotate({
  description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = Schema.Struct({
  inline: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema).annotate({
      description: 'Secrets encrypted with KMS key and the associated secret environment variable.',
    }),
  ),
  secretManager: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema).annotate({
      description: 'Secrets in Secret Manager and associated secret environment variable.',
    }),
  ),
}).annotate({ description: 'Secrets and secret environment variables.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Explains the failure issue in more detail using hard-coded text.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'FAILURE_TYPE_UNSPECIFIED',
      'PUSH_FAILED',
      'PUSH_IMAGE_NOT_FOUND',
      'PUSH_NOT_AUTHORIZED',
      'LOGGING_FAILURE',
      'USER_BUILD_STEP',
      'FETCH_SOURCE_FAILED',
    ]).annotate({ description: 'The name of the failure.' }),
  ),
}).annotate({ description: 'A fatal problem encountered during the execution of the build.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema =
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      }),
    ),
  }).annotate({
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
    }),
  ),
}).annotate({
  description:
    'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Volume = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = Schema.Struct({
  defaultLogsBucketBehavior: Schema.optionalKey(
    Schema.Literals([
      'DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED',
      'REGIONAL_USER_OWNED_BUCKET',
    ]).annotate({ description: 'Optional. Option to specify how default logs buckets are setup.' }),
  ),
  diskSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
    }),
  ),
  dynamicSubstitutions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
    }),
  ),
  logStreamingOption: Schema.optionalKey(
    Schema.Literals(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF']).annotate({
      description: 'Option to define build log streaming behavior to Google Cloud Storage.',
    }),
  ),
  logging: Schema.optionalKey(
    Schema.Literals([
      'LOGGING_UNSPECIFIED',
      'LEGACY',
      'GCS_ONLY',
      'STACKDRIVER_ONLY',
      'CLOUD_LOGGING_ONLY',
      'NONE',
    ]).annotate({
      description:
        'Option to specify the logging mode, which determines if and where build logs are stored.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.Literals([
      'UNSPECIFIED',
      'N1_HIGHCPU_8',
      'N1_HIGHCPU_32',
      'E2_HIGHCPU_8',
      'E2_HIGHCPU_32',
    ]).annotate({ description: 'Compute Engine machine type on which to run the build.' }),
  ),
  pool: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema.annotate({
      description:
        'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    }),
  ),
  requestedVerifyOption: Schema.optionalKey(
    Schema.Literals(['NOT_VERIFIED', 'VERIFIED']).annotate({
      description: 'Requested verifiability options.',
    }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
    }),
  ),
  sourceProvenanceHash: Schema.optionalKey(
    Schema.Array(Schema.Literals(['NONE', 'SHA256', 'MD5', 'SHA512'])).annotate({
      description: 'Requested hash for SourceProvenance.',
    }),
  ),
  substitutionOption: Schema.optionalKey(
    Schema.Literals(['MUST_MATCH', 'ALLOW_LOOSE']).annotate({
      description:
        'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema).annotate({
      description:
        'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    }),
  ),
  workerPool: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field deprecated; please use `pool.name` instead.',
    }),
  ),
}).annotate({ description: 'Optional arguments to enable specific features of builds.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Docker Registry 2.0 digest.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
    }),
  ),
  pushTiming: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing the specified image.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An image built by the pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['NONE', 'SHA256', 'MD5', 'SHA512']).annotate({
      description: 'The type of hash that was performed.',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The hash value.' })),
}).annotate({ description: 'Container message for hash values.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Hash = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = Schema.Struct({
  fileHash: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema).annotate({
      description: 'Collection of file hashes.',
    }),
  ),
}).annotate({
  description:
    'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = Schema.Struct(
  {
    fileHashes: Schema.optionalKey(
      ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.annotate({
        description: 'Hash types and values of the Maven Artifact.',
      }),
    ),
    pushTiming: Schema.optionalKey(
      ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
        description: 'Output only. Stores timing information for pushing the specified artifact.',
        readOnly: true,
      }),
    ),
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'URI of the uploaded artifact.' }),
    ),
  },
).annotate({ description: 'A Maven artifact uploaded using the MavenArtifact directive.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = Schema.Struct({
  fileHashes: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.annotate({
      description: 'Hash types and values of the npm package.',
    }),
  ),
  pushTiming: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'URI of the uploaded npm package.' }),
  ),
}).annotate({
  description: 'An npm package uploaded to Artifact Registry using the NpmPackage directive.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = Schema.Struct(
  {
    fileHashes: Schema.optionalKey(
      ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.annotate({
        description: 'Hash types and values of the Python Artifact.',
      }),
    ),
    pushTiming: Schema.optionalKey(
      ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
        description: 'Output only. Stores timing information for pushing the specified artifact.',
        readOnly: true,
      }),
    ),
    uri: Schema.optionalKey(
      Schema.String.annotate({ description: 'URI of the uploaded artifact.' }),
    ),
  },
).annotate({ description: 'Artifact uploaded using the PythonPackage directive.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = Schema.Struct({
  artifactManifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
    }),
  ),
  artifactTiming: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
      description: 'Time to push all non-container artifacts to Cloud Storage.',
    }),
  ),
  buildStepImages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of build step digests, in the order corresponding to build step indices.',
    }),
  ),
  buildStepOutputs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema).annotate({
      description: 'Container images that were built as a part of the build.',
    }),
  ),
  mavenArtifacts: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema).annotate({
      description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
    }),
  ),
  npmPackages: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema).annotate({
      description: 'Npm packages uploaded to Artifact Registry at the end of the build.',
    }),
  ),
  numArtifacts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
    }),
  ),
  pythonPackages: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema).annotate({
      description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
    }),
  ),
}).annotate({ description: 'Artifacts created by the build pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Results = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
    }),
  ),
}).annotate({
  description:
    'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secret = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = Schema.Struct({
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
    }),
  ),
}).annotate({ description: 'Location of the source in any accessible Git repository.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = Schema.Struct({
  branchName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
    }),
  ),
  commitSha: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explicit commit SHA to build.' }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
    }),
  ),
  invertRegex: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only trigger a build if the revision regex does NOT match the revision regex.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
    }),
  ),
  repoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the Cloud Source Repository.' }),
  ),
  substitutions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
    }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
    }),
  ),
}).annotate({ description: 'Location of the source in a Google Cloud Source Repository.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
    }),
  ),
  object: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
    }),
  ),
}).annotate({ description: 'Location of the source in an archive file in Google Cloud Storage.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = Schema.Struct(
  {
    bucket: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      }),
    ),
  },
).annotate({
  description:
    'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = Schema.Struct({
  gitSource: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema.annotate({
      description: 'If provided, get the source from this Git repository.',
    }),
  ),
  repoSource: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.annotate({
      description: 'If provided, get the source from this location in a Cloud Source Repository.',
    }),
  ),
  storageSource: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.annotate({
      description: 'If provided, get the source from this location in Google Cloud Storage.',
    }),
  ),
  storageSourceManifest: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.annotate({
      description:
        'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    }),
  ),
}).annotate({ description: 'Location of the source in a supported storage service.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Source = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = Schema.Struct({
  fileHashes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema,
    ).annotate({
      description:
        'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
      readOnly: true,
    }),
  ),
  resolvedRepoSource: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.annotate({
      description:
        "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
    }),
  ),
  resolvedStorageSource: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.annotate({
      description:
        "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
    }),
  ),
  resolvedStorageSourceManifest: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.annotate({
      description:
        "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
    }),
  ),
}).annotate({
  description:
    'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = Schema.Struct({
  allowExitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
    }),
  ),
  allowFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
    }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
    }),
  ),
  dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
    }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Return code from running the step.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
    }),
  ),
  pullTiming: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
      readOnly: true,
    }),
  ),
  script: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
    }),
  ),
  secretEnv: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
      readOnly: true,
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
    }),
  ),
  timing: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.annotate({
      description: 'Output only. Stores timing information for executing this build step.',
      readOnly: true,
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema).annotate({
      description:
        'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
    }),
  ),
  waitFor: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
    }),
  ),
}).annotate({ description: 'A step in the build pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = Schema.Struct({
  priority: Schema.optionalKey(
    Schema.Literals(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT']).annotate({
      description: 'The priority for this warning.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explanation of the warning generated.' }),
  ),
}).annotate({ description: 'A non-fatal problem encountered during the execution of the build.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = Schema.Struct({
  approval: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema.annotate({
      description:
        "Output only. Describes this build's approval configuration, status, and result.",
      readOnly: true,
    }),
  ),
  artifacts: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema.annotate({
      description:
        'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
    }),
  ),
  availableSecrets: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema.annotate({
      description: 'Secrets and secret environment variables.',
    }),
  ),
  buildTriggerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the request to create the build was received.',
      readOnly: true,
    }),
  ),
  failureInfo: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema.annotate({
      description: 'Output only. Contains information about the build when status=FAILURE.',
      readOnly: true,
    }),
  ),
  finishTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier of the build.',
      readOnly: true,
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
    }),
  ),
  logUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URL to logs for this build in Google Cloud Console.',
      readOnly: true,
    }),
  ),
  logsBucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
      readOnly: true,
    }),
  ),
  options: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema.annotate({
      description: 'Special options for this build.',
    }),
  ),
  projectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. ID of the project.', readOnly: true }),
  ),
  queueTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
    }),
  ),
  results: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema.annotate({
      description: 'Output only. Results of the build.',
      readOnly: true,
    }),
  ),
  secrets: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema).annotate({
      description:
        'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
    }),
  ),
  source: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema.annotate({
      description: 'The location of the source files to build.',
    }),
  ),
  sourceProvenance: Schema.optionalKey(
    ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema.annotate({
      description: 'Output only. A permanent fixed identifier for source.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which execution of the build was started.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. Status of the build.', readOnly: true }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Customer-readable message about the current status.',
      readOnly: true,
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema).annotate({
      description: 'Required. The operations to be performed on the workspace.',
    }),
  ),
  substitutions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Substitutions data for `Build` resource.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags for annotation of a `Build`. These are not docker tags.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
    }),
  ),
  timing: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
    ).annotate({
      description:
        'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
      readOnly: true,
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema).annotate({
      description: 'Output only. Non-fatal problems encountered during the execution of the build.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
})

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Build = Schema.Schema.Type<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema
>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FixableTotalByDigestSchema = Schema.Struct({
  fixableCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of fixable vulnerabilities associated with this resource.',
    }),
  ),
  resource: Schema.optionalKey(ResourceSchema.annotate({ description: 'The affected resource.' })),
  severity: Schema.optionalKey(
    Schema.Literals([
      'SEVERITY_UNSPECIFIED',
      'MINIMAL',
      'LOW',
      'MEDIUM',
      'HIGH',
      'CRITICAL',
    ]).annotate({
      description:
        'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of vulnerabilities associated with this resource.',
    }),
  ),
}).annotate({
  description: 'Per resource and severity counts of fixable and total vulnerabilities.',
})

export type FixableTotalByDigest = Schema.Schema.Type<typeof FixableTotalByDigestSchema>

export const GetPolicyOptionsSchema = Schema.Struct({
  requestedPolicyVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = Schema.Schema.Type<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Schema.Struct({
  options: Schema.optionalKey(
    GetPolicyOptionsSchema.annotate({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }),
  ),
}).annotate({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = Schema.Schema.Type<typeof GetIamPolicyRequestSchema>

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time that this operation was marked completed or failed.',
    }),
  ),
}).annotate({
  description:
    'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
})

export type GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata = Schema.Schema.Type<
  typeof GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema
>

export const ListNoteOccurrencesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to provide to skip to a particular spot in the list.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(OccurrenceSchema).annotate({
      description: 'The occurrences attached to the specified note.',
    }),
  ),
}).annotate({ description: 'Response for listing occurrences for a note.' })

export type ListNoteOccurrencesResponse = Schema.Schema.Type<
  typeof ListNoteOccurrencesResponseSchema
>

export const ListNotesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
    }),
  ),
  notes: Schema.optionalKey(
    Schema.Array(NoteSchema).annotate({ description: 'The notes requested.' }),
  ),
}).annotate({ description: 'Response for listing notes.' })

export type ListNotesResponse = Schema.Schema.Type<typeof ListNotesResponseSchema>

export const ListOccurrencesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(OccurrenceSchema).annotate({ description: 'The occurrences requested.' }),
  ),
}).annotate({ description: 'Response for listing occurrences.' })

export type ListOccurrencesResponse = Schema.Schema.Type<typeof ListOccurrencesResponseSchema>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = Schema.Schema.Type<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = Schema.Schema.Type<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const VulnerabilityOccurrencesSummarySchema = Schema.Struct({
  counts: Schema.optionalKey(
    Schema.Array(FixableTotalByDigestSchema).annotate({
      description: 'A listing by resource of the number of fixable and total vulnerabilities.',
    }),
  ),
}).annotate({
  description:
    'A summary of how many vulnerability occurrences there are per resource and severity type.',
})

export type VulnerabilityOccurrencesSummary = Schema.Schema.Type<
  typeof VulnerabilityOccurrencesSummarySchema
>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OccurrenceSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OccurrenceSchema),
  response: Schema.toStandardSchemaV1(OccurrenceSchema),
})

export const getV1beta1NameNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const getV1beta1NameOccurrencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNoteOccurrencesResponseSchema),
})

export const getV1beta1ParentNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNotesResponseSchema),
})

export const postV1beta1ParentNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      noteId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NoteSchema),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const postV1beta1ParentNotesBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchCreateNotesRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreateNotesResponseSchema),
})

export const getV1beta1ParentOccurrencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOccurrencesResponseSchema),
})

export const postV1beta1ParentOccurrencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OccurrenceSchema),
  response: Schema.toStandardSchemaV1(OccurrenceSchema),
})

export const postV1beta1ParentOccurrencesBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(BatchCreateOccurrencesRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreateOccurrencesResponseSchema),
})

export const getV1beta1ParentOccurrencesVulnerabilitySummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VulnerabilityOccurrencesSummarySchema),
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})
