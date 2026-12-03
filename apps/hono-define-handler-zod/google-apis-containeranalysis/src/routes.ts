import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AliasContextSchema = z
  .object({
    kind: z
      .enum(['KIND_UNSPECIFIED', 'FIXED', 'MOVABLE', 'OTHER'])
      .meta({ description: 'The alias kind.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The alias name.' }).exactOptional(),
  })
  .meta({ description: 'An alias to a repo revision.' })

export type AliasContext = z.infer<typeof AliasContextSchema>

export const AnalysisCompletedSchema = z
  .object({ analysisType: z.array(z.string()).exactOptional() })
  .meta({
    description:
      'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
  })

export type AnalysisCompleted = z.infer<typeof AnalysisCompletedSchema>

export const ArtifactSchema = z
  .object({
    checksum: z
      .string()
      .meta({
        description:
          'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
      })
      .exactOptional(),
    names: z
      .array(z.string())
      .meta({
        description:
          'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Artifact describes a build product.' })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactHashesSchema = z
  .object({ sha256: z.string().exactOptional() })
  .meta({ description: 'Defines a hash object for use in Materials and Products.' })

export type ArtifactHashes = z.infer<typeof ArtifactHashesSchema>

export const ArtifactRuleSchema = z
  .object({ artifactRule: z.array(z.string()).exactOptional() })
  .meta({ description: 'Defines an object to declare an in-toto artifact rule' })

export type ArtifactRule = z.infer<typeof ArtifactRuleSchema>

export const JustificationSchema = z
  .object({
    details: z
      .string()
      .meta({ description: 'Additional details on why this justification was chosen.' })
      .exactOptional(),
    justificationType: z
      .enum([
        'JUSTIFICATION_TYPE_UNSPECIFIED',
        'COMPONENT_NOT_PRESENT',
        'VULNERABLE_CODE_NOT_PRESENT',
        'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH',
        'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY',
        'INLINE_MITIGATIONS_ALREADY_EXIST',
      ])
      .meta({ description: 'The justification type for this vulnerability.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
  })

export type Justification = z.infer<typeof JustificationSchema>

export const RelatedUrlSchema = z
  .object({
    label: z.string().meta({ description: 'Label to describe usage of the URL.' }).exactOptional(),
    url: z
      .string()
      .meta({ description: 'Specific URL associated with the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for any related URL information.' })

export type RelatedUrl = z.infer<typeof RelatedUrlSchema>

export const RemediationSchema = z
  .object({
    details: z
      .string()
      .meta({
        description: 'Contains a comprehensive human-readable discussion of the remediation.',
      })
      .exactOptional(),
    remediationType: z
      .enum([
        'REMEDIATION_TYPE_UNSPECIFIED',
        'MITIGATION',
        'NO_FIX_PLANNED',
        'NONE_AVAILABLE',
        'VENDOR_FIX',
        'WORKAROUND',
      ])
      .meta({ description: 'The type of remediation that can be applied.' })
      .exactOptional(),
    remediationUri: RelatedUrlSchema.meta({
      description: 'Contains the URL where to obtain the remediation.',
    }).exactOptional(),
  })
  .meta({
    description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
  })

export type Remediation = z.infer<typeof RemediationSchema>

export const AssessmentSchema = z
  .object({
    cve: z
      .string()
      .meta({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      })
      .exactOptional(),
    impacts: z
      .array(z.string())
      .meta({
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      })
      .exactOptional(),
    justification: JustificationSchema.meta({
      description:
        'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
    }).exactOptional(),
    longDescription: z
      .string()
      .meta({ description: 'A detailed description of this Vex.' })
      .exactOptional(),
    relatedUris: z
      .array(RelatedUrlSchema)
      .meta({
        description:
          'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
      })
      .exactOptional(),
    remediations: z
      .array(RemediationSchema)
      .meta({
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({ description: 'A one sentence description of this Vex.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'AFFECTED', 'NOT_AFFECTED', 'FIXED', 'UNDER_INVESTIGATION'])
      .meta({ description: 'Provides the state of this Vulnerability assessment.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Assessment provides all information that is related to a single vulnerability for this product.',
  })

export type Assessment = z.infer<typeof AssessmentSchema>

export const SignatureSchema = z
  .object({
    publicKeyId: z
      .string()
      .meta({
        description:
          'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
  })

export type Signature = z.infer<typeof SignatureSchema>

export const GenericSignedAttestationSchema = z
  .object({
    contentType: z
      .enum(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON'])
      .meta({
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
      })
      .exactOptional(),
    serializedPayload: z
      .string()
      .meta({
        description:
          'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
      })
      .exactOptional(),
    signatures: z
      .array(SignatureSchema)
      .meta({
        description:
          'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
  })

export type GenericSignedAttestation = z.infer<typeof GenericSignedAttestationSchema>

export const PgpSignedAttestationSchema = z
  .object({
    contentType: z
      .enum(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON'])
      .meta({
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
      })
      .exactOptional(),
    pgpKeyId: z
      .string()
      .meta({
        description:
          'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
  })

export type PgpSignedAttestation = z.infer<typeof PgpSignedAttestationSchema>

export const AttestationSchema = z
  .object({
    genericSignedAttestation: GenericSignedAttestationSchema.exactOptional(),
    pgpSignedAttestation: PgpSignedAttestationSchema.meta({
      description: 'A PGP signed attestation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
  })

export type Attestation = z.infer<typeof AttestationSchema>

export const HintSchema = z
  .object({
    humanReadableName: z
      .string()
      .meta({
        description:
          'Required. The human readable name of this attestation authority, for example "qa".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
  })

export type Hint = z.infer<typeof HintSchema>

export const AuthoritySchema = z
  .object({
    hint: HintSchema.meta({
      description: 'Hint hints at the purpose of the attestation authority.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
  })

export type Authority = z.infer<typeof AuthoritySchema>

export const FingerprintSchema = z
  .object({
    v1Name: z
      .string()
      .meta({
        description:
          "Required. The layer ID of the final layer in the Docker image's v1 representation.",
      })
      .exactOptional(),
    v2Blob: z
      .array(z.string())
      .meta({ description: 'Required. The ordered list of v2 blobs that represent a given image.' })
      .exactOptional(),
    v2Name: z
      .string()
      .meta({
        description:
          'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A set of properties that uniquely identify a given Docker image.' })

export type Fingerprint = z.infer<typeof FingerprintSchema>

export const BasisSchema = z
  .object({
    fingerprint: FingerprintSchema.meta({
      description: 'Required. Immutable. The fingerprint of the base image.',
    }).exactOptional(),
    resourceUrl: z
      .string()
      .meta({
        description:
          'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
  })

export type Basis = z.infer<typeof BasisSchema>

export const BuildSignatureSchema = z
  .object({
    keyId: z
      .string()
      .meta({
        description:
          'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
      })
      .exactOptional(),
    keyType: z
      .enum(['KEY_TYPE_UNSPECIFIED', 'PGP_ASCII_ARMORED', 'PKIX_PEM'])
      .meta({
        description:
          'The type of the key, either stored in `public_key` or referenced in `key_id`.',
      })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({
        description:
          'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message encapsulating the signature of the verified build.' })

export type BuildSignature = z.infer<typeof BuildSignatureSchema>

export const BuildSchema = z
  .object({
    builderVersion: z
      .string()
      .meta({
        description: 'Required. Immutable. Version of the builder which produced this build.',
      })
      .exactOptional(),
    signature: BuildSignatureSchema.meta({
      description:
        'Signature of the build in occurrences pointing to this build note containing build details.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
  })

export type Build = z.infer<typeof BuildSchema>

export const DeployableSchema = z
  .object({
    resourceUri: z
      .array(z.string())
      .meta({ description: 'Required. Resource URI for the artifact being deployed.' })
      .exactOptional(),
  })
  .meta({ description: 'An artifact that can be deployed in some runtime.' })

export type Deployable = z.infer<typeof DeployableSchema>

export const DiscoverySchema = z
  .object({
    analysisKind: z
      .enum([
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
      ])
      .meta({
        description: 'Required. Immutable. The kind of analysis that is handled by this discovery.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
  })

export type Discovery = z.infer<typeof DiscoverySchema>

export const SigningKeySchema = z
  .object({
    keyId: z
      .string()
      .meta({ description: 'key_id is an identifier for the signing key.' })
      .exactOptional(),
    keyScheme: z
      .string()
      .meta({
        description:
          'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
      })
      .exactOptional(),
    keyType: z
      .string()
      .meta({
        description:
          'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
      })
      .exactOptional(),
    publicKeyValue: z
      .string()
      .meta({ description: 'This field contains the actual public key.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
  })

export type SigningKey = z.infer<typeof SigningKeySchema>

export const InTotoSchema = z
  .object({
    expectedCommand: z
      .array(z.string())
      .meta({ description: 'This field contains the expected command used to perform the step.' })
      .exactOptional(),
    expectedMaterials: z
      .array(ArtifactRuleSchema)
      .meta({
        description:
          'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
      })
      .exactOptional(),
    expectedProducts: z.array(ArtifactRuleSchema).exactOptional(),
    signingKeys: z
      .array(SigningKeySchema)
      .meta({
        description:
          'This field contains the public keys that can be used to verify the signatures on the step metadata.',
      })
      .exactOptional(),
    stepName: z
      .string()
      .meta({ description: 'This field identifies the name of the step in the supply chain.' })
      .exactOptional(),
    threshold: z
      .string()
      .meta({
        description:
          "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
  })

export type InToto = z.infer<typeof InTotoSchema>

export const DigestSchema = z
  .object({
    algo: z.string().meta({ description: '`SHA1`, `SHA512` etc.' }).exactOptional(),
    digestBytes: z.string().meta({ description: 'Value of the digest.' }).exactOptional(),
  })
  .meta({ description: 'Digest information.' })

export type Digest = z.infer<typeof DigestSchema>

export const VersionSchema = z
  .object({
    epoch: z
      .int32()
      .meta({ description: 'Used to correct mistakes in the version numbering scheme.' })
      .exactOptional(),
    inclusive: z
      .boolean()
      .meta({
        description:
          'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
      })
      .exactOptional(),
    kind: z
      .enum(['VERSION_KIND_UNSPECIFIED', 'NORMAL', 'MINIMUM', 'MAXIMUM'])
      .meta({
        description:
          'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required only when version kind is NORMAL. The main part of the version name.',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'The iteration of the package build from the above version.' })
      .exactOptional(),
  })
  .meta({ description: 'Version contains structured information about the version of a package.' })

export type Version = z.infer<typeof VersionSchema>

export const DistributionSchema = z
  .object({
    architecture: z
      .enum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'])
      .meta({
        description:
          'The CPU architecture for which packages in this distribution channel were built.',
      })
      .exactOptional(),
    cpeUri: z
      .string()
      .meta({
        description:
          'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The distribution channel-specific description of this package.' })
      .exactOptional(),
    latestVersion: VersionSchema.meta({
      description: 'The latest available version of this package in this distribution channel.',
    }).exactOptional(),
    maintainer: z
      .string()
      .meta({ description: 'A freeform string denoting the maintainer of this package.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The distribution channel-specific homepage for this package.' })
      .exactOptional(),
  })
  .meta({
    description:
      "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
  })

export type Distribution = z.infer<typeof DistributionSchema>

export const LicenseSchema = z
  .object({
    comments: z.string().meta({ description: 'Comments' }).exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
      })
      .exactOptional(),
  })
  .meta({ description: 'License information.' })

export type License = z.infer<typeof LicenseSchema>

export const PackageSchema = z
  .object({
    architecture: z
      .enum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'])
      .meta({
        description:
          'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
      })
      .exactOptional(),
    cpeUri: z
      .string()
      .meta({
        description:
          'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of this package.' })
      .exactOptional(),
    digest: z
      .array(DigestSchema)
      .meta({
        description:
          'Hash value, typically a file digest, that allows unique identification a specific package.',
      })
      .exactOptional(),
    distribution: z
      .array(DistributionSchema)
      .meta({ description: 'The various channels by which a package is distributed.' })
      .exactOptional(),
    license: LicenseSchema.meta({
      description: 'Licenses that have been declared by the authors of the package.',
    }).exactOptional(),
    maintainer: z
      .string()
      .meta({ description: 'A freeform text denoting the maintainer of this package.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. Immutable. The name of the package.' })
      .exactOptional(),
    packageType: z
      .string()
      .meta({
        description:
          'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The homepage for this package.' }).exactOptional(),
    version: VersionSchema.meta({ description: 'The version of the package.' }).exactOptional(),
  })
  .meta({ description: 'Package represents a particular package version.' })

export type Package = z.infer<typeof PackageSchema>

export const DocumentNoteSchema = z
  .object({
    dataLicence: z
      .string()
      .meta({
        description:
          'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
      })
      .exactOptional(),
    spdxVersion: z
      .string()
      .meta({
        description:
          'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  })

export type DocumentNote = z.infer<typeof DocumentNoteSchema>

export const SBOMReferenceNoteSchema = z
  .object({
    format: z
      .string()
      .meta({ description: 'The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The note representing an SBOM reference.' })

export type SBOMReferenceNote = z.infer<typeof SBOMReferenceNoteSchema>

export const FileNoteSchema = z
  .object({
    checksum: z
      .array(z.string())
      .meta({
        description:
          'Provide a unique identifier to match analysis information on each specific file in a package',
      })
      .exactOptional(),
    fileType: z
      .enum([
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
      ])
      .meta({ description: 'This field provides information about the type of file identified' })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Identify the full path and filename that corresponds to the file information in this section',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  })

export type FileNote = z.infer<typeof FileNoteSchema>

export const ExternalRefSchema = z
  .object({
    category: z
      .enum(['CATEGORY_UNSPECIFIED', 'SECURITY', 'PACKAGE_MANAGER', 'PERSISTENT_ID', 'OTHER'])
      .meta({
        description:
          'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({
        description: 'Human-readable information about the purpose and target of the reference',
      })
      .exactOptional(),
    locator: z
      .string()
      .meta({
        description:
          'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: "Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)" })
      .exactOptional(),
  })
  .meta({
    description:
      'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
  })

export type ExternalRef = z.infer<typeof ExternalRefSchema>

export const PackageInfoNoteSchema = z
  .object({
    analyzed: z
      .boolean()
      .meta({
        description:
          'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
      })
      .exactOptional(),
    attribution: z
      .string()
      .meta({
        description:
          'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
      })
      .exactOptional(),
    checksum: z
      .string()
      .meta({
        description:
          'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
      })
      .exactOptional(),
    copyright: z
      .string()
      .meta({
        description: 'Identify the copyright holders of the package, as well as any dates present',
      })
      .exactOptional(),
    detailedDescription: z
      .string()
      .meta({ description: 'A more detailed description of the package' })
      .exactOptional(),
    downloadLocation: z
      .string()
      .meta({
        description:
          'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
      })
      .exactOptional(),
    externalRefs: z.array(ExternalRefSchema).meta({ description: 'ExternalRef' }).exactOptional(),
    filesLicenseInfo: z
      .array(z.string())
      .meta({
        description:
          'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
      })
      .exactOptional(),
    homePage: z
      .string()
      .meta({
        description:
          "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
      })
      .exactOptional(),
    licenseDeclared: LicenseSchema.meta({
      description: 'List the licenses that have been declared by the authors of the package',
    }).exactOptional(),
    originator: z
      .string()
      .meta({
        description:
          'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
      })
      .exactOptional(),
    packageType: z
      .string()
      .meta({ description: 'The type of package: OS, MAVEN, GO, GO_STDLIB, etc.' })
      .exactOptional(),
    summaryDescription: z
      .string()
      .meta({ description: 'A short description of the package' })
      .exactOptional(),
    supplier: z
      .string()
      .meta({
        description:
          'Identify the actual distribution source for the package/directory identified in the SPDX file',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Identify the full name of the package as given by the Package Originator',
      })
      .exactOptional(),
    verificationCode: z
      .string()
      .meta({
        description:
          'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Identify the version of the package' })
      .exactOptional(),
  })
  .meta({
    description:
      'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  })

export type PackageInfoNote = z.infer<typeof PackageInfoNoteSchema>

export const RelationshipNoteSchema = z
  .object({
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of relationship between the source and target SPDX elements' })
      .exactOptional(),
  })
  .meta({
    description:
      'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  })

export type RelationshipNote = z.infer<typeof RelationshipNoteSchema>

export const CVSSSchema = z
  .object({
    attackComplexity: z
      .enum([
        'ATTACK_COMPLEXITY_UNSPECIFIED',
        'ATTACK_COMPLEXITY_LOW',
        'ATTACK_COMPLEXITY_HIGH',
        'ATTACK_COMPLEXITY_MEDIUM',
      ])
      .meta({ description: 'Defined in CVSS v3, CVSS v2' })
      .exactOptional(),
    attackVector: z
      .enum([
        'ATTACK_VECTOR_UNSPECIFIED',
        'ATTACK_VECTOR_NETWORK',
        'ATTACK_VECTOR_ADJACENT',
        'ATTACK_VECTOR_LOCAL',
        'ATTACK_VECTOR_PHYSICAL',
      ])
      .meta({
        description:
          'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
      })
      .exactOptional(),
    authentication: z
      .enum([
        'AUTHENTICATION_UNSPECIFIED',
        'AUTHENTICATION_MULTIPLE',
        'AUTHENTICATION_SINGLE',
        'AUTHENTICATION_NONE',
      ])
      .meta({ description: 'Defined in CVSS v2' })
      .exactOptional(),
    availabilityImpact: z
      .enum([
        'IMPACT_UNSPECIFIED',
        'IMPACT_HIGH',
        'IMPACT_LOW',
        'IMPACT_NONE',
        'IMPACT_PARTIAL',
        'IMPACT_COMPLETE',
      ])
      .meta({ description: 'Defined in CVSS v3, CVSS v2' })
      .exactOptional(),
    baseScore: z
      .float32()
      .meta({ description: 'The base score is a function of the base metric scores.' })
      .exactOptional(),
    confidentialityImpact: z
      .enum([
        'IMPACT_UNSPECIFIED',
        'IMPACT_HIGH',
        'IMPACT_LOW',
        'IMPACT_NONE',
        'IMPACT_PARTIAL',
        'IMPACT_COMPLETE',
      ])
      .meta({ description: 'Defined in CVSS v3, CVSS v2' })
      .exactOptional(),
    exploitabilityScore: z.float32().exactOptional(),
    impactScore: z.float32().exactOptional(),
    integrityImpact: z
      .enum([
        'IMPACT_UNSPECIFIED',
        'IMPACT_HIGH',
        'IMPACT_LOW',
        'IMPACT_NONE',
        'IMPACT_PARTIAL',
        'IMPACT_COMPLETE',
      ])
      .meta({ description: 'Defined in CVSS v3, CVSS v2' })
      .exactOptional(),
    privilegesRequired: z
      .enum([
        'PRIVILEGES_REQUIRED_UNSPECIFIED',
        'PRIVILEGES_REQUIRED_NONE',
        'PRIVILEGES_REQUIRED_LOW',
        'PRIVILEGES_REQUIRED_HIGH',
      ])
      .meta({ description: 'Defined in CVSS v3' })
      .exactOptional(),
    scope: z
      .enum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED'])
      .meta({ description: 'Defined in CVSS v3' })
      .exactOptional(),
    userInteraction: z
      .enum(['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'])
      .meta({ description: 'Defined in CVSS v3' })
      .exactOptional(),
  })
  .meta({
    description:
      'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
  })

export type CVSS = z.infer<typeof CVSSSchema>

export const CVSSv3Schema = z
  .object({
    attackComplexity: z
      .enum(['ATTACK_COMPLEXITY_UNSPECIFIED', 'ATTACK_COMPLEXITY_LOW', 'ATTACK_COMPLEXITY_HIGH'])
      .exactOptional(),
    attackVector: z
      .enum([
        'ATTACK_VECTOR_UNSPECIFIED',
        'ATTACK_VECTOR_NETWORK',
        'ATTACK_VECTOR_ADJACENT',
        'ATTACK_VECTOR_LOCAL',
        'ATTACK_VECTOR_PHYSICAL',
      ])
      .meta({
        description:
          'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
      })
      .exactOptional(),
    availabilityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .exactOptional(),
    baseScore: z
      .float32()
      .meta({ description: 'The base score is a function of the base metric scores.' })
      .exactOptional(),
    confidentialityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .exactOptional(),
    exploitabilityScore: z.float32().exactOptional(),
    impactScore: z.float32().exactOptional(),
    integrityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .exactOptional(),
    privilegesRequired: z
      .enum([
        'PRIVILEGES_REQUIRED_UNSPECIFIED',
        'PRIVILEGES_REQUIRED_NONE',
        'PRIVILEGES_REQUIRED_LOW',
        'PRIVILEGES_REQUIRED_HIGH',
      ])
      .exactOptional(),
    scope: z.enum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']).exactOptional(),
    userInteraction: z
      .enum(['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'])
      .exactOptional(),
  })
  .meta({
    description:
      'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
  })

export type CVSSv3 = z.infer<typeof CVSSv3Schema>

export const VulnerabilityLocationSchema = z
  .object({
    cpeUri: z
      .string()
      .meta({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
      })
      .exactOptional(),
    package: z
      .string()
      .meta({ description: 'Required. The package being described.' })
      .exactOptional(),
    version: VersionSchema.meta({
      description: 'Required. The version of the package being described.',
    }).exactOptional(),
  })
  .meta({ description: 'The location of the vulnerability.' })

export type VulnerabilityLocation = z.infer<typeof VulnerabilityLocationSchema>

export const DetailSchema = z
  .object({
    cpeUri: z
      .string()
      .meta({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A vendor-specific description of this note.' })
      .exactOptional(),
    fixedLocation: VulnerabilityLocationSchema.meta({
      description: 'The fix for this specific package version.',
    }).exactOptional(),
    isObsolete: z
      .boolean()
      .meta({
        description:
          'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
      })
      .exactOptional(),
    maxAffectedVersion: VersionSchema.meta({
      description: 'The max version of the package in which the vulnerability exists.',
    }).exactOptional(),
    minAffectedVersion: VersionSchema.meta({
      description: 'The min version of the package in which the vulnerability exists.',
    }).exactOptional(),
    package: z
      .string()
      .meta({ description: 'Required. The name of the package where the vulnerability was found.' })
      .exactOptional(),
    packageType: z
      .string()
      .meta({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc).',
      })
      .exactOptional(),
    severityName: z
      .string()
      .meta({ description: 'The severity (eg: distro assigned severity) for this vulnerability.' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The source from which the information in this Detail was obtained.' })
      .exactOptional(),
    sourceUpdateTime: z
      .string()
      .meta({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({ description: 'The name of the vendor of the product.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
  })

export type Detail = z.infer<typeof DetailSchema>

export const KnowledgeBaseSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The KB name (generally of the form KB[0-9]+ i.e. KB123456).' })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
    })
    .exactOptional(),
})

export type KnowledgeBase = z.infer<typeof KnowledgeBaseSchema>

export const WindowsDetailSchema = z.object({
  cpeUri: z
    .string()
    .meta({
      description:
        'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the vulnerability.' })
    .exactOptional(),
  fixingKbs: z
    .array(KnowledgeBaseSchema)
    .meta({
      description:
        "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Required. The name of the vulnerability.' })
    .exactOptional(),
})

export type WindowsDetail = z.infer<typeof WindowsDetailSchema>

export const VulnerabilitySchema = z
  .object({
    cvssScore: z
      .float32()
      .meta({ description: 'The CVSS score for this vulnerability.' })
      .exactOptional(),
    cvssV2: CVSSSchema.meta({
      description: 'The full description of the CVSS for version 2.',
    }).exactOptional(),
    cvssV3: CVSSv3Schema.meta({
      description: 'The full description of the CVSS for version 3.',
    }).exactOptional(),
    cvssVersion: z
      .enum(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3'])
      .meta({ description: 'CVSS version used to populate cvss_score and severity.' })
      .exactOptional(),
    cwe: z
      .array(z.string())
      .meta({
        description:
          'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
      })
      .exactOptional(),
    details: z
      .array(DetailSchema)
      .meta({
        description:
          'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({ description: 'Note provider assigned impact of the vulnerability.' })
      .exactOptional(),
    sourceUpdateTime: z
      .string()
      .meta({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      })
      .exactOptional(),
    windowsDetails: z
      .array(WindowsDetailSchema)
      .meta({
        description:
          "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Vulnerability provides metadata about a security vulnerability in a Note.',
  })

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const ProductSchema = z
  .object({
    genericUri: z
      .string()
      .meta({
        description:
          'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the product.' }).exactOptional(),
  })
  .meta({
    description: 'Product contains information about a product and how to uniquely identify it.',
  })

export type Product = z.infer<typeof ProductSchema>

export const PublisherSchema = z
  .object({
    issuingAuthority: z
      .string()
      .meta({
        description:
          "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "Name of the publisher. Examples: 'Google', 'Google Cloud Platform'." })
      .exactOptional(),
    publisherNamespace: z
      .string()
      .meta({
        description:
          'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
      })
      .exactOptional(),
  })
  .meta({ description: 'Publisher contains information about the publisher of this Note.' })

export type Publisher = z.infer<typeof PublisherSchema>

export const VulnerabilityAssessmentNoteSchema = z
  .object({
    assessment: AssessmentSchema.meta({
      description: 'Represents a vulnerability assessment for the product.',
    }).exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
      })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({ description: 'A detailed description of this Vex.' })
      .exactOptional(),
    product: ProductSchema.meta({
      description: 'The product affected by this vex.',
    }).exactOptional(),
    publisher: PublisherSchema.meta({
      description: 'Publisher details of this Note.',
    }).exactOptional(),
    shortDescription: z
      .string()
      .meta({ description: 'A one sentence description of this Vex.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the note. E.g. `Vex-Debian-11.4`' })
      .exactOptional(),
  })
  .meta({
    description:
      "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
  })

export type VulnerabilityAssessmentNote = z.infer<typeof VulnerabilityAssessmentNoteSchema>

export const NoteSchema = z
  .object({
    attestationAuthority: AuthoritySchema.meta({
      description: 'A note describing an attestation role.',
    }).exactOptional(),
    baseImage: BasisSchema.meta({ description: 'A note describing a base image.' }).exactOptional(),
    build: BuildSchema.meta({
      description: 'A note describing build provenance for a verifiable build.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time this note was created. This field can be used as a filter in list requests.',
      })
      .exactOptional(),
    deployable: DeployableSchema.meta({
      description: 'A note describing something that can be deployed.',
    }).exactOptional(),
    discovery: DiscoverySchema.meta({
      description: 'A note describing the initial analysis of a resource.',
    }).exactOptional(),
    expirationTime: z
      .string()
      .meta({ description: 'Time of expiration for this note. Empty if note does not expire.' })
      .exactOptional(),
    intoto: InTotoSchema.meta({
      description: 'A note describing an in-toto link.',
    }).exactOptional(),
    kind: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The type of analysis. This field can be used as a filter in list requests.',
      })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({ description: 'A detailed description of this note.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
      })
      .exactOptional(),
    package: PackageSchema.meta({
      description: 'A note describing a package hosted by various package managers.',
    }).exactOptional(),
    relatedNoteNames: z
      .array(z.string())
      .meta({ description: 'Other notes related to this note.' })
      .exactOptional(),
    relatedUrl: z
      .array(RelatedUrlSchema)
      .meta({ description: 'URLs associated with this note.' })
      .exactOptional(),
    sbom: DocumentNoteSchema.meta({
      description: 'A note describing a software bill of materials.',
    }).exactOptional(),
    sbomReference: SBOMReferenceNoteSchema.meta({
      description: 'A note describing an SBOM reference.',
    }).exactOptional(),
    shortDescription: z
      .string()
      .meta({ description: 'A one sentence description of this note.' })
      .exactOptional(),
    spdxFile: FileNoteSchema.meta({
      description: 'A note describing an SPDX File.',
    }).exactOptional(),
    spdxPackage: PackageInfoNoteSchema.meta({
      description: 'A note describing an SPDX Package.',
    }).exactOptional(),
    spdxRelationship: RelationshipNoteSchema.meta({
      description: 'A note describing an SPDX File.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
      })
      .exactOptional(),
    vulnerability: VulnerabilitySchema.meta({
      description: 'A note describing a package vulnerability.',
    }).exactOptional(),
    vulnerabilityAssessment: VulnerabilityAssessmentNoteSchema.meta({
      description: 'A note describing a vulnerability assessment.',
    }).exactOptional(),
  })
  .meta({ description: 'A type of analysis that can be done for a resource.' })

export type Note = z.infer<typeof NoteSchema>

export const BatchCreateNotesRequestSchema = z
  .object({
    notes: z
      .record(z.string(), NoteSchema)
      .meta({
        description:
          'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to create notes in batch.' })

export type BatchCreateNotesRequest = z.infer<typeof BatchCreateNotesRequestSchema>

export const BatchCreateNotesResponseSchema = z
  .object({
    notes: z
      .array(NoteSchema)
      .meta({ description: 'The notes that were created.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for creating notes in batch.' })

export type BatchCreateNotesResponse = z.infer<typeof BatchCreateNotesResponseSchema>

export const DetailsSchema = z
  .object({
    attestation: AttestationSchema.meta({
      description: 'Required. Attestation for the resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of an attestation occurrence.' })

export type Details = z.infer<typeof DetailsSchema>

export const CommandSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({ description: 'Command-line arguments used when executing this command.' })
      .exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          'Working directory (relative to project source root) used when running this command.',
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({ description: 'Environment variables set before running this command.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
      })
      .exactOptional(),
    waitFor: z
      .array(z.string())
      .meta({ description: 'The ID(s) of the command(s) that this command depends on.' })
      .exactOptional(),
  })
  .meta({ description: 'Command describes a step performed as part of the build pipeline.' })

export type Command = z.infer<typeof CommandSchema>

export const ProjectRepoIdSchema = z
  .object({
    projectId: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    repoName: z
      .string()
      .meta({ description: 'The name of the repo. Leave empty for the default repo.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
  })

export type ProjectRepoId = z.infer<typeof ProjectRepoIdSchema>

export const RepoIdSchema = z
  .object({
    projectRepoId: ProjectRepoIdSchema.meta({
      description: 'A combination of a project ID and a repo name.',
    }).exactOptional(),
    uid: z
      .string()
      .meta({ description: 'A server-assigned, globally unique identifier.' })
      .exactOptional(),
  })
  .meta({ description: 'A unique identifier for a Cloud Repo.' })

export type RepoId = z.infer<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = z
  .object({
    aliasContext: AliasContextSchema.meta({
      description: 'An alias, which may be a branch or tag.',
    }).exactOptional(),
    repoId: RepoIdSchema.meta({ description: 'The ID of the repo.' }).exactOptional(),
    revisionId: z.string().meta({ description: 'A revision ID.' }).exactOptional(),
  })
  .meta({
    description:
      'A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.',
  })

export type CloudRepoSourceContext = z.infer<typeof CloudRepoSourceContextSchema>

export const GerritSourceContextSchema = z
  .object({
    aliasContext: AliasContextSchema.meta({
      description: 'An alias, which may be a branch or tag.',
    }).exactOptional(),
    gerritProject: z
      .string()
      .meta({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
      })
      .exactOptional(),
    hostUri: z
      .string()
      .meta({ description: 'The URI of a running Gerrit instance.' })
      .exactOptional(),
    revisionId: z.string().meta({ description: 'A revision (commit) ID.' }).exactOptional(),
  })
  .meta({ description: 'A SourceContext referring to a Gerrit project.' })

export type GerritSourceContext = z.infer<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = z
  .object({
    revisionId: z.string().meta({ description: 'Git commit hash.' }).exactOptional(),
    url: z.string().meta({ description: 'Git repository URL.' }).exactOptional(),
  })
  .meta({
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
  })

export type GitSourceContext = z.infer<typeof GitSourceContextSchema>

export const SourceContextSchema = z
  .object({
    cloudRepo: CloudRepoSourceContextSchema.meta({
      description: 'A SourceContext referring to a revision in a Google Cloud Source Repo.',
    }).exactOptional(),
    gerrit: GerritSourceContextSchema.meta({
      description: 'A SourceContext referring to a Gerrit project.',
    }).exactOptional(),
    git: GitSourceContextSchema.meta({
      description: 'A SourceContext referring to any third party Git repo (e.g., GitHub).',
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels with user defined metadata.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  })

export type SourceContext = z.infer<typeof SourceContextSchema>

export const HashSchema = z
  .object({
    type: z
      .enum(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'GO_MODULE_H1', 'SHA512'])
      .meta({ description: 'Required. The type of hash that was performed.' })
      .exactOptional(),
    value: z.string().meta({ description: 'Required. The hash value.' }).exactOptional(),
  })
  .meta({ description: 'Container message for hash values.' })

export type Hash = z.infer<typeof HashSchema>

export const FileHashesSchema = z
  .object({
    fileHash: z
      .array(HashSchema)
      .meta({ description: 'Required. Collection of file hashes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
  })

export type FileHashes = z.infer<typeof FileHashesSchema>

export const SourceSchema = z
  .object({
    additionalContexts: z
      .array(SourceContextSchema)
      .meta({
        description:
          'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
      })
      .exactOptional(),
    artifactStorageSourceUri: z
      .string()
      .meta({
        description:
          'If provided, the input binary artifacts for the build came from this location.',
      })
      .exactOptional(),
    context: SourceContextSchema.meta({
      description: 'If provided, the source code used for the build came from this location.',
    }).exactOptional(),
    fileHashes: z
      .record(z.string(), FileHashesSchema)
      .meta({
        description:
          'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Source describes the location of the source used for the build.' })

export type Source = z.infer<typeof SourceSchema>

export const BuildProvenanceSchema = z
  .object({
    buildOptions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
      })
      .exactOptional(),
    builderVersion: z
      .string()
      .meta({ description: 'Version string of the builder at the time this build was executed.' })
      .exactOptional(),
    builtArtifacts: z
      .array(ArtifactSchema)
      .meta({ description: 'Output of the build.' })
      .exactOptional(),
    commands: z
      .array(CommandSchema)
      .meta({ description: 'Commands requested by the build.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Time at which the build was created.' })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description:
          "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Time at which execution of the build was finished.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Required. Unique identifier of the build.' })
      .exactOptional(),
    logsUri: z
      .string()
      .meta({ description: 'URI where any logs for this provenance were written.' })
      .exactOptional(),
    projectId: z.string().meta({ description: 'ID of the project.' }).exactOptional(),
    sourceProvenance: SourceSchema.meta({
      description: 'Details of the Source input to the build.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Time at which execution of the build was started.' })
      .exactOptional(),
    triggerId: z
      .string()
      .meta({
        description: 'Trigger identifier if the build was triggered automatically; empty if not.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
  })

export type BuildProvenance = z.infer<typeof BuildProvenanceSchema>

export const GrafeasV1beta1BuildDetailsSchema = z
  .object({
    provenance: BuildProvenanceSchema.meta({
      description: 'Required. The actual provenance for the build.',
    }).exactOptional(),
    provenanceBytes: z
      .string()
      .meta({
        description:
          'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of a build occurrence.' })

export type GrafeasV1beta1BuildDetails = z.infer<typeof GrafeasV1beta1BuildDetailsSchema>

export const DeploymentSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Address of the runtime element hosting this deployment.' })
      .exactOptional(),
    config: z
      .string()
      .meta({ description: 'Configuration used to create this deployment.' })
      .exactOptional(),
    deployTime: z
      .string()
      .meta({ description: 'Required. Beginning of the lifetime of this deployment.' })
      .exactOptional(),
    platform: z
      .enum(['PLATFORM_UNSPECIFIED', 'GKE', 'FLEX', 'CUSTOM'])
      .meta({ description: 'Platform hosting this deployment.' })
      .exactOptional(),
    resourceUri: z
      .array(z.string())
      .meta({
        description:
          'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
      })
      .exactOptional(),
    undeployTime: z
      .string()
      .meta({ description: 'End of the lifetime of this deployment.' })
      .exactOptional(),
    userEmail: z
      .string()
      .meta({ description: 'Identity of the user that triggered this deployment.' })
      .exactOptional(),
  })
  .meta({ description: 'The period during which some deployable was active in a runtime.' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const GrafeasV1beta1DeploymentDetailsSchema = z
  .object({
    deployment: DeploymentSchema.meta({
      description: 'Required. Deployment history for the resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a deployment occurrence.' })

export type GrafeasV1beta1DeploymentDetails = z.infer<typeof GrafeasV1beta1DeploymentDetailsSchema>

export const LayerSchema = z
  .object({
    arguments: z
      .string()
      .meta({ description: 'The recovered arguments to the Dockerfile directive.' })
      .exactOptional(),
    directive: z
      .enum([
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
      ])
      .meta({
        description: 'Required. The recovered Dockerfile directive used to construct this layer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Layer holds metadata specific to a layer of a Docker image.' })

export type Layer = z.infer<typeof LayerSchema>

export const DerivedSchema = z
  .object({
    baseResourceUrl: z
      .string()
      .meta({
        description:
          'Output only. This contains the base image URL for the derived image occurrence.',
      })
      .exactOptional(),
    distance: z
      .int32()
      .meta({
        description:
          'Output only. The number of layers by which this image differs from the associated image basis.',
      })
      .exactOptional(),
    fingerprint: FingerprintSchema.meta({
      description: 'Required. The fingerprint of the derived image.',
    }).exactOptional(),
    layerInfo: z
      .array(LayerSchema)
      .meta({
        description:
          'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
  })

export type Derived = z.infer<typeof DerivedSchema>

export const GrafeasV1beta1ImageDetailsSchema = z
  .object({
    derivedImage: DerivedSchema.meta({
      description: 'Required. Immutable. The child image derived from the base image.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of an image occurrence.' })

export type GrafeasV1beta1ImageDetails = z.infer<typeof GrafeasV1beta1ImageDetailsSchema>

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

export const DiscoveredSchema = z
  .object({
    analysisCompleted: AnalysisCompletedSchema.exactOptional(),
    analysisError: z
      .array(StatusSchema)
      .meta({
        description:
          'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
      })
      .exactOptional(),
    analysisStatus: z
      .enum([
        'ANALYSIS_STATUS_UNSPECIFIED',
        'PENDING',
        'SCANNING',
        'FINISHED_SUCCESS',
        'COMPLETE',
        'FINISHED_FAILED',
        'FINISHED_UNSUPPORTED',
      ])
      .meta({ description: 'The status of discovery for the resource.' })
      .exactOptional(),
    analysisStatusError: StatusSchema.meta({
      description:
        'When an error is encountered this will contain a LocalizedMessage under details to show to the user. The LocalizedMessage is output only and populated by the API.',
    }).exactOptional(),
    continuousAnalysis: z
      .enum(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE'])
      .meta({ description: 'Whether the resource is continuously analyzed.' })
      .exactOptional(),
    lastAnalysisTime: z
      .string()
      .meta({
        description:
          'The last time continuous analysis was done for this resource. Deprecated, do not use.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the analysis status of a discovered resource.' })

export type Discovered = z.infer<typeof DiscoveredSchema>

export const GrafeasV1beta1DiscoveryDetailsSchema = z
  .object({
    discovered: DiscoveredSchema.meta({
      description: 'Required. Analysis status for the discovered resource.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a discovery occurrence.' })

export type GrafeasV1beta1DiscoveryDetails = z.infer<typeof GrafeasV1beta1DiscoveryDetailsSchema>

export const EnvelopeSignatureSchema = z.object({
  keyid: z.string().exactOptional(),
  sig: z.string().exactOptional(),
})

export type EnvelopeSignature = z.infer<typeof EnvelopeSignatureSchema>

export const EnvelopeSchema = z
  .object({
    payload: z.string().exactOptional(),
    payloadType: z.string().exactOptional(),
    signatures: z.array(EnvelopeSignatureSchema).exactOptional(),
  })
  .meta({
    description:
      'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
  })

export type Envelope = z.infer<typeof EnvelopeSchema>

export const LocationSchema = z
  .object({
    cpeUri: z
      .string()
      .meta({
        description:
          'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'The path from which we gathered that this package/version is installed.',
      })
      .exactOptional(),
    version: VersionSchema.meta({
      description: 'Deprecated. The version installed at this location.',
    }).exactOptional(),
  })
  .meta({
    description:
      "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
  })

export type Location = z.infer<typeof LocationSchema>

export const InstallationSchema = z
  .object({
    architecture: z
      .enum(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64'])
      .meta({
        description:
          'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
        readOnly: true,
      })
      .exactOptional(),
    cpeUri: z
      .string()
      .meta({
        description:
          'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
        readOnly: true,
      })
      .exactOptional(),
    license: LicenseSchema.meta({
      description: 'Licenses that have been declared by the authors of the package.',
    }).exactOptional(),
    location: z
      .array(LocationSchema)
      .meta({
        description:
          'All of the places within the filesystem versions of this package have been found.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Required. Output only. The name of the installed package.',
        readOnly: true,
      })
      .exactOptional(),
    packageType: z
      .string()
      .meta({
        description:
          'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
        readOnly: true,
      })
      .exactOptional(),
    version: VersionSchema.meta({
      description: 'Output only. The version of the package.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description: 'This represents how a particular software package may be installed on a system.',
  })

export type Installation = z.infer<typeof InstallationSchema>

export const GrafeasV1beta1PackageDetailsSchema = z
  .object({
    installation: InstallationSchema.meta({
      description: 'Required. Where the package was installed.',
    }).exactOptional(),
  })
  .meta({ description: 'Details of a package occurrence.' })

export type GrafeasV1beta1PackageDetails = z.infer<typeof GrafeasV1beta1PackageDetailsSchema>

export const GrafeasV1beta1IntotoSignatureSchema = z
  .object({ keyid: z.string().exactOptional(), sig: z.string().exactOptional() })
  .meta({ description: 'A signature object consists of the KeyID used and the signature itself.' })

export type GrafeasV1beta1IntotoSignature = z.infer<typeof GrafeasV1beta1IntotoSignatureSchema>

export const ByProductsSchema = z
  .object({ customValues: z.record(z.string(), z.string()).exactOptional() })
  .meta({
    description:
      'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
  })

export type ByProducts = z.infer<typeof ByProductsSchema>

export const EnvironmentSchema = z
  .object({ customValues: z.record(z.string(), z.string()).exactOptional() })
  .meta({
    description:
      'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const GrafeasV1beta1IntotoArtifactSchema = z.object({
  hashes: ArtifactHashesSchema.exactOptional(),
  resourceUri: z.string().exactOptional(),
})

export type GrafeasV1beta1IntotoArtifact = z.infer<typeof GrafeasV1beta1IntotoArtifactSchema>

export const LinkSchema = z
  .object({
    byproducts: ByProductsSchema.meta({
      description:
        'ByProducts are data generated as part of a software supply chain step, but are not the actual result of the step.',
    }).exactOptional(),
    command: z
      .array(z.string())
      .meta({
        description:
          'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
      })
      .exactOptional(),
    environment: EnvironmentSchema.meta({
      description:
        'This is a field that can be used to capture information about the environment. It is suggested for this field to contain information that details environment variables, filesystem information, and the present working directory. The recommended structure of this field is: "environment": { "custom_values": { "variables": "", "filesystem": "", "workdir": "", "": "..." } }',
    }).exactOptional(),
    materials: z
      .array(GrafeasV1beta1IntotoArtifactSchema)
      .meta({
        description:
          'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
      })
      .exactOptional(),
    products: z
      .array(GrafeasV1beta1IntotoArtifactSchema)
      .meta({
        description:
          'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This corresponds to an in-toto link.' })

export type Link = z.infer<typeof LinkSchema>

export const GrafeasV1beta1IntotoDetailsSchema = z
  .object({
    signatures: z.array(GrafeasV1beta1IntotoSignatureSchema).exactOptional(),
    signed: LinkSchema.exactOptional(),
  })
  .meta({
    description:
      'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
  })

export type GrafeasV1beta1IntotoDetails = z.infer<typeof GrafeasV1beta1IntotoDetailsSchema>

export const ResourceSchema = z
  .object({
    contentHash: HashSchema.meta({
      description:
        'Deprecated, do not use. Use uri instead. The hash of the resource content. For example, the Docker digest.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An entity that can have metadata. For example, a Docker image.' })

export type Resource = z.infer<typeof ResourceSchema>

export const DocumentOccurrenceSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
      })
      .exactOptional(),
    creatorComment: z
      .string()
      .meta({
        description:
          'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
      })
      .exactOptional(),
    creators: z
      .array(z.string())
      .meta({
        description:
          "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
      })
      .exactOptional(),
    documentComment: z
      .string()
      .meta({
        description:
          'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
      })
      .exactOptional(),
    externalDocumentRefs: z
      .array(z.string())
      .meta({
        description: 'Identify any external SPDX documents referenced within this SPDX document',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
      })
      .exactOptional(),
    licenseListVersion: z
      .string()
      .meta({
        description:
          'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Identify name of this document as designated by creator' })
      .exactOptional(),
  })
  .meta({
    description:
      'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  })

export type DocumentOccurrence = z.infer<typeof DocumentOccurrenceSchema>

export const SbomReferenceIntotoPredicateSchema = z
  .object({
    digest: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of algorithm to digest of the contents of the SBOM.' })
      .exactOptional(),
    location: z.string().meta({ description: 'The location of the SBOM.' }).exactOptional(),
    mimeType: z.string().meta({ description: 'The mime type of the SBOM.' }).exactOptional(),
    referrerId: z
      .string()
      .meta({ description: 'The person or system referring this predicate to the consumer.' })
      .exactOptional(),
  })
  .meta({ description: 'A predicate which describes the SBOM being referenced.' })

export type SbomReferenceIntotoPredicate = z.infer<typeof SbomReferenceIntotoPredicateSchema>

export const SubjectSchema = z
  .object({
    digest: z
      .record(z.string(), z.string())
      .meta({
        description:
          '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Identifier to distinguish this artifact from others within the subject.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
  })

export type Subject = z.infer<typeof SubjectSchema>

export const SbomReferenceIntotoPayloadSchema = z
  .object({
    _type: z
      .string()
      .meta({ description: 'Identifier for the schema of the Statement.' })
      .exactOptional(),
    predicate: SbomReferenceIntotoPredicateSchema.meta({
      description:
        'Additional parameters of the Predicate. Includes the actual data about the SBOM.',
    }).exactOptional(),
    predicateType: z
      .string()
      .meta({ description: 'URI identifying the type of the Predicate.' })
      .exactOptional(),
    subject: z
      .array(SubjectSchema)
      .meta({
        description:
          'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
  })

export type SbomReferenceIntotoPayload = z.infer<typeof SbomReferenceIntotoPayloadSchema>

export const SBOMReferenceOccurrenceSchema = z
  .object({
    payload: SbomReferenceIntotoPayloadSchema.meta({
      description: 'The actual payload that contains the SBOM reference data.',
    }).exactOptional(),
    payloadType: z
      .string()
      .meta({
        description:
          "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
      })
      .exactOptional(),
    signatures: z
      .array(EnvelopeSignatureSchema)
      .meta({ description: 'The signatures over the payload.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
  })

export type SBOMReferenceOccurrence = z.infer<typeof SBOMReferenceOccurrenceSchema>

export const FileOccurrenceSchema = z
  .object({
    attributions: z
      .array(z.string())
      .meta({
        description:
          'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({
        description:
          'This field provides a place for the SPDX file creator to record any general comments about the file',
      })
      .exactOptional(),
    contributors: z
      .array(z.string())
      .meta({
        description:
          'This field provides a place for the SPDX file creator to record file contributors',
      })
      .exactOptional(),
    copyright: z
      .string()
      .meta({
        description: 'Identify the copyright holder of the file, as well as any dates present',
      })
      .exactOptional(),
    filesLicenseInfo: z
      .array(z.string())
      .meta({
        description:
          'This field contains the license information actually found in the file, if any',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      })
      .exactOptional(),
    licenseConcluded: LicenseSchema.meta({
      description:
        'This field contains the license the SPDX file creator has concluded as governing the file or alternative values if the governing license cannot be determined',
    }).exactOptional(),
    notice: z
      .string()
      .meta({
        description:
          'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  })

export type FileOccurrence = z.infer<typeof FileOccurrenceSchema>

export const PackageInfoOccurrenceSchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'A place for the SPDX file creator to record any general comments about the package being described',
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          'Provide the actual file name of the package, or path of the directory being treated as a package',
      })
      .exactOptional(),
    homePage: z
      .string()
      .meta({
        description:
          "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      })
      .exactOptional(),
    licenseConcluded: LicenseSchema.meta({
      description: 'package or alternative values, if the governing license cannot be determined',
    }).exactOptional(),
    packageType: z
      .string()
      .meta({
        description: 'Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.',
        readOnly: true,
      })
      .exactOptional(),
    sourceInfo: z
      .string()
      .meta({
        description:
          'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
      })
      .exactOptional(),
    summaryDescription: z
      .string()
      .meta({ description: 'Output only. A short description of the package', readOnly: true })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Output only. Identify the full name of the package as given by the Package Originator',
        readOnly: true,
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Output only. Identify the version of the package', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  })

export type PackageInfoOccurrence = z.infer<typeof PackageInfoOccurrenceSchema>

export const RelationshipOccurrenceSchema = z
  .object({
    comment: z
      .string()
      .meta({
        description:
          'A place for the SPDX file creator to record any general comments about the relationship',
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description: 'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. The type of relationship between the source and target SPDX elements',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  })

export type RelationshipOccurrence = z.infer<typeof RelationshipOccurrenceSchema>

export const PackageIssueSchema = z
  .object({
    affectedLocation: VulnerabilityLocationSchema.meta({
      description: 'Required. The location of the vulnerability.',
    }).exactOptional(),
    effectiveSeverity: z
      .enum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({
        description:
          'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
        readOnly: true,
      })
      .exactOptional(),
    fixedLocation: VulnerabilityLocationSchema.meta({
      description: 'The location of the available fix for vulnerability.',
    }).exactOptional(),
    packageType: z
      .string()
      .meta({ description: 'The type of package (e.g. OS, MAVEN, GO).' })
      .exactOptional(),
    severityName: z
      .string()
      .meta({
        description:
          'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
  })

export type PackageIssue = z.infer<typeof PackageIssueSchema>

export const VexAssessmentSchema = z
  .object({
    cve: z
      .string()
      .meta({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      })
      .exactOptional(),
    impacts: z
      .array(z.string())
      .meta({
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      })
      .exactOptional(),
    justification: JustificationSchema.meta({
      description:
        'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
    }).exactOptional(),
    noteName: z
      .string()
      .meta({
        description:
          'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
      })
      .exactOptional(),
    relatedUris: z
      .array(RelatedUrlSchema)
      .meta({
        description:
          'Holds a list of references associated with this vulnerability item and assessment.',
      })
      .exactOptional(),
    remediations: z
      .array(RemediationSchema)
      .meta({
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'AFFECTED', 'NOT_AFFECTED', 'FIXED', 'UNDER_INVESTIGATION'])
      .meta({ description: 'Provides the state of this Vulnerability assessment.' })
      .exactOptional(),
  })
  .meta({
    description:
      'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
  })

export type VexAssessment = z.infer<typeof VexAssessmentSchema>

export const GrafeasV1beta1VulnerabilityDetailsSchema = z
  .object({
    cvssScore: z
      .float32()
      .meta({
        description:
          'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
      })
      .exactOptional(),
    cvssV2: CVSSSchema.meta({
      description: 'The cvss v2 score for the vulnerability.',
    }).exactOptional(),
    cvssV3: CVSSSchema.meta({
      description: 'The cvss v3 score for the vulnerability.',
    }).exactOptional(),
    cvssVersion: z
      .enum(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3'])
      .meta({ description: 'Output only. CVSS version used to populate cvss_score and severity.' })
      .exactOptional(),
    effectiveSeverity: z
      .enum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({
        description:
          'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
      })
      .exactOptional(),
    longDescription: z
      .string()
      .meta({ description: 'Output only. A detailed description of this vulnerability.' })
      .exactOptional(),
    packageIssue: z
      .array(PackageIssueSchema)
      .meta({
        description:
          'Required. The set of affected locations and their fixes (if available) within the associated resource.',
      })
      .exactOptional(),
    relatedUrls: z
      .array(RelatedUrlSchema)
      .meta({ description: 'Output only. URLs related to this vulnerability.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({
        description: 'Output only. The note provider assigned Severity of the vulnerability.',
      })
      .exactOptional(),
    shortDescription: z
      .string()
      .meta({ description: 'Output only. A one sentence description of this vulnerability.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc)',
      })
      .exactOptional(),
    vexAssessment: VexAssessmentSchema.exactOptional(),
  })
  .meta({ description: 'Details of a vulnerability Occurrence.' })

export type GrafeasV1beta1VulnerabilityDetails = z.infer<
  typeof GrafeasV1beta1VulnerabilityDetailsSchema
>

export const OccurrenceSchema = z
  .object({
    attestation: DetailsSchema.meta({
      description: 'Describes an attestation of an artifact.',
    }).exactOptional(),
    build: GrafeasV1beta1BuildDetailsSchema.meta({
      description: 'Describes a verifiable build.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this occurrence was created.' })
      .exactOptional(),
    deployment: GrafeasV1beta1DeploymentDetailsSchema.meta({
      description: 'Describes the deployment of an artifact on a runtime.',
    }).exactOptional(),
    derivedImage: GrafeasV1beta1ImageDetailsSchema.meta({
      description: 'Describes how this resource derives from the basis in the associated note.',
    }).exactOptional(),
    discovered: GrafeasV1beta1DiscoveryDetailsSchema.meta({
      description: 'Describes when a resource was discovered.',
    }).exactOptional(),
    envelope: EnvelopeSchema.meta({
      description: 'https://github.com/secure-systems-lab/dsse',
    }).exactOptional(),
    installation: GrafeasV1beta1PackageDetailsSchema.meta({
      description: 'Describes the installation of a package on the linked resource.',
    }).exactOptional(),
    intoto: GrafeasV1beta1IntotoDetailsSchema.meta({
      description: 'Describes a specific in-toto link.',
    }).exactOptional(),
    kind: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
      })
      .exactOptional(),
    noteName: z
      .string()
      .meta({
        description:
          'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
      })
      .exactOptional(),
    remediation: z
      .string()
      .meta({ description: 'A description of actions that can be taken to remedy the note.' })
      .exactOptional(),
    resource: ResourceSchema.meta({
      description: 'Required. Immutable. The resource for which the occurrence applies.',
    }).exactOptional(),
    sbom: DocumentOccurrenceSchema.meta({
      description: 'Describes a specific software bill of materials document.',
    }).exactOptional(),
    sbomReference: SBOMReferenceOccurrenceSchema.meta({
      description: 'Describes a specific SBOM reference occurrences.',
    }).exactOptional(),
    spdxFile: FileOccurrenceSchema.meta({
      description: 'Describes a specific SPDX File.',
    }).exactOptional(),
    spdxPackage: PackageInfoOccurrenceSchema.meta({
      description: 'Describes a specific SPDX Package.',
    }).exactOptional(),
    spdxRelationship: RelationshipOccurrenceSchema.meta({
      description: 'Describes a specific SPDX Relationship.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The time this occurrence was last updated.' })
      .exactOptional(),
    vulnerability: GrafeasV1beta1VulnerabilityDetailsSchema.meta({
      description: 'Describes a security vulnerability.',
    }).exactOptional(),
  })
  .meta({ description: 'An instance of an analysis type that has been found on a resource.' })

export type Occurrence = z.infer<typeof OccurrenceSchema>

export const BatchCreateOccurrencesRequestSchema = z
  .object({
    occurrences: z
      .array(OccurrenceSchema)
      .meta({ description: 'Required. The occurrences to create. Max allowed length is 1000.' })
      .exactOptional(),
  })
  .meta({ description: 'Request to create occurrences in batch.' })

export type BatchCreateOccurrencesRequest = z.infer<typeof BatchCreateOccurrencesRequestSchema>

export const BatchCreateOccurrencesResponseSchema = z
  .object({
    occurrences: z
      .array(OccurrenceSchema)
      .meta({ description: 'The occurrences that were created.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for creating occurrences in batch.' })

export type BatchCreateOccurrencesResponse = z.infer<typeof BatchCreateOccurrencesResponseSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const TimeSpanSchema = z
  .object({
    endTime: z.string().meta({ description: 'End of time span.' }).exactOptional(),
    startTime: z.string().meta({ description: 'Start of time span.' }).exactOptional(),
  })
  .meta({ description: 'Start and end times for a build execution phase. Next ID: 3' })

export type TimeSpan = z.infer<typeof TimeSpanSchema>

export const VolumeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
  })

export type Volume = z.infer<typeof VolumeSchema>

export const BuildStepSchema = z
  .object({
    allowExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      })
      .exactOptional(),
    allowFailure: z
      .boolean()
      .meta({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      })
      .exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      })
      .exactOptional(),
    exitCode: z
      .int32()
      .meta({ description: 'Output only. Return code from running the step.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      })
      .exactOptional(),
    pullTiming: TimeSpanSchema.meta({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
    }).exactOptional(),
    script: z
      .string()
      .meta({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      })
      .exactOptional(),
    secretEnv: z
      .array(z.string())
      .meta({
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      })
      .exactOptional(),
    timing: TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for executing this build step.',
    }).exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      })
      .exactOptional(),
    waitFor: z
      .array(z.string())
      .meta({
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A step in the build pipeline. Next ID: 20' })

export type BuildStep = z.infer<typeof BuildStepSchema>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = z
  .object({
    approvalRequired: z
      .boolean()
      .meta({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ApprovalConfig describes configuration for manual approval of a build.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = z
  .object({
    approvalTime: z
      .string()
      .meta({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      })
      .exactOptional(),
    approverAccount: z
      .string()
      .meta({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Optional. An optional comment for this manual approval result.' })
      .exactOptional(),
    decision: z
      .enum(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED'])
      .meta({ description: 'Required. The decision of this manual approval.' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema = z
  .object({
    artifactId: z
      .string()
      .meta({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = z
  .object({
    packagePath: z
      .string()
      .meta({ description: 'Path to the package.json. e.g. workspace/path/to/package' })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = z
  .object({
    endTime: z.string().meta({ description: 'End of time span.' }).exactOptional(),
    startTime: z.string().meta({ description: 'Start of time span.' }).exactOptional(),
  })
  .meta({ description: 'Start and end times for a build execution phase.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema = z
  .object({
    location: z
      .string()
      .meta({
        description:
          'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
      })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({ description: "Path globs used to match files in the build's workspace." })
      .exactOptional(),
    timing: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing all artifact objects.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema = z
  .object({
    paths: z
      .array(z.string())
      .meta({
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      })
      .exactOptional(),
    repository: z
      .string()
      .meta({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = z
  .object({
    images: z
      .array(z.string())
      .meta({
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      })
      .exactOptional(),
    mavenArtifacts: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema)
      .meta({
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      })
      .exactOptional(),
    npmPackages: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema)
      .meta({
        description:
          "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
      })
      .exactOptional(),
    objects: ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema.meta({
      description:
        "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
    }).exactOptional(),
    pythonPackages: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema)
      .meta({
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = z
  .object({
    config: ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema.meta({
      description: 'Output only. Configuration for manual approval of this build.',
      readOnly: true,
    }).exactOptional(),
    result: ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema.meta({
      description: 'Output only. Result of manual approval for this Build.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'])
      .meta({ description: "Output only. The state of this build's approval.", readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: "BuildApproval describes a build's approval configuration, state, and result.",
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = z
  .object({
    envMap: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = z
  .object({
    env: z
      .string()
      .meta({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      })
      .exactOptional(),
    versionName: z
      .string()
      .meta({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = z
  .object({
    inline: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema)
      .meta({
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      })
      .exactOptional(),
    secretManager: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema)
      .meta({
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Secrets and secret environment variables.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: 'Explains the failure issue in more detail using hard-coded text.' })
      .exactOptional(),
    type: z
      .enum([
        'FAILURE_TYPE_UNSPECIFIED',
        'PUSH_FAILED',
        'PUSH_IMAGE_NOT_FOUND',
        'PUSH_NOT_AUTHORIZED',
        'LOGGING_FAILURE',
        'USER_BUILD_STEP',
        'FETCH_SOURCE_FAILED',
      ])
      .meta({ description: 'The name of the failure.' })
      .exactOptional(),
  })
  .meta({ description: 'A fatal problem encountered during the execution of the build.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Volume = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = z
  .object({
    defaultLogsBucketBehavior: z
      .enum(['DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED', 'REGIONAL_USER_OWNED_BUCKET'])
      .meta({ description: 'Optional. Option to specify how default logs buckets are setup.' })
      .exactOptional(),
    diskSizeGb: z
      .string()
      .meta({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      })
      .exactOptional(),
    dynamicSubstitutions: z
      .boolean()
      .meta({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      })
      .exactOptional(),
    logStreamingOption: z
      .enum(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF'])
      .meta({
        description: 'Option to define build log streaming behavior to Google Cloud Storage.',
      })
      .exactOptional(),
    logging: z
      .enum([
        'LOGGING_UNSPECIFIED',
        'LEGACY',
        'GCS_ONLY',
        'STACKDRIVER_ONLY',
        'CLOUD_LOGGING_ONLY',
        'NONE',
      ])
      .meta({
        description:
          'Option to specify the logging mode, which determines if and where build logs are stored.',
      })
      .exactOptional(),
    machineType: z
      .enum(['UNSPECIFIED', 'N1_HIGHCPU_8', 'N1_HIGHCPU_32', 'E2_HIGHCPU_8', 'E2_HIGHCPU_32'])
      .meta({ description: 'Compute Engine machine type on which to run the build.' })
      .exactOptional(),
    pool: ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema.meta({
      description:
        'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    }).exactOptional(),
    requestedVerifyOption: z
      .enum(['NOT_VERIFIED', 'VERIFIED'])
      .meta({ description: 'Requested verifiability options.' })
      .exactOptional(),
    secretEnv: z
      .array(z.string())
      .meta({
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      })
      .exactOptional(),
    sourceProvenanceHash: z
      .array(z.enum(['NONE', 'SHA256', 'MD5', 'SHA512']))
      .meta({ description: 'Requested hash for SourceProvenance.' })
      .exactOptional(),
    substitutionOption: z
      .enum(['MUST_MATCH', 'ALLOW_LOOSE'])
      .meta({
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
      })
      .exactOptional(),
    volumes: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema)
      .meta({
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      })
      .exactOptional(),
    workerPool: z
      .string()
      .meta({ description: 'This field deprecated; please use `pool.name` instead.' })
      .exactOptional(),
  })
  .meta({ description: 'Optional arguments to enable specific features of builds.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = z
  .object({
    digest: z.string().meta({ description: 'Docker Registry 2.0 digest.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      })
      .exactOptional(),
    pushTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified image.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'An image built by the pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = z
  .object({
    type: z
      .enum(['NONE', 'SHA256', 'MD5', 'SHA512'])
      .meta({ description: 'The type of hash that was performed.' })
      .exactOptional(),
    value: z.string().meta({ description: 'The hash value.' }).exactOptional(),
  })
  .meta({ description: 'Container message for hash values.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Hash = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = z
  .object({
    fileHash: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema)
      .meta({ description: 'Collection of file hashes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = z
  .object({
    fileHashes: ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.meta({
      description: 'Hash types and values of the Maven Artifact.',
    }).exactOptional(),
    pushTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }).exactOptional(),
    uri: z.string().meta({ description: 'URI of the uploaded artifact.' }).exactOptional(),
  })
  .meta({ description: 'A Maven artifact uploaded using the MavenArtifact directive.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = z
  .object({
    fileHashes: ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.meta({
      description: 'Hash types and values of the npm package.',
    }).exactOptional(),
    pushTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }).exactOptional(),
    uri: z.string().meta({ description: 'URI of the uploaded npm package.' }).exactOptional(),
  })
  .meta({
    description: 'An npm package uploaded to Artifact Registry using the NpmPackage directive.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = z
  .object({
    fileHashes: ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema.meta({
      description: 'Hash types and values of the Python Artifact.',
    }).exactOptional(),
    pushTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for pushing the specified artifact.',
      readOnly: true,
    }).exactOptional(),
    uri: z.string().meta({ description: 'URI of the uploaded artifact.' }).exactOptional(),
  })
  .meta({ description: 'Artifact uploaded using the PythonPackage directive.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = z
  .object({
    artifactManifest: z
      .string()
      .meta({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      })
      .exactOptional(),
    artifactTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Time to push all non-container artifacts to Cloud Storage.',
    }).exactOptional(),
    buildStepImages: z
      .array(z.string())
      .meta({
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      })
      .exactOptional(),
    buildStepOutputs: z
      .array(z.string())
      .meta({
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      })
      .exactOptional(),
    images: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema)
      .meta({ description: 'Container images that were built as a part of the build.' })
      .exactOptional(),
    mavenArtifacts: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema)
      .meta({
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      })
      .exactOptional(),
    npmPackages: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema)
      .meta({ description: 'Npm packages uploaded to Artifact Registry at the end of the build.' })
      .exactOptional(),
    numArtifacts: z
      .string()
      .meta({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      })
      .exactOptional(),
    pythonPackages: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema)
      .meta({
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Artifacts created by the build pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Results = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({ description: 'Cloud KMS key name to use to decrypt these envs.' })
      .exactOptional(),
    secretEnv: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secret = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = z
  .object({
    dir: z
      .string()
      .meta({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({
        description:
          'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in any accessible Git repository.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = z
  .object({
    branchName: z
      .string()
      .meta({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
    commitSha: z.string().meta({ description: 'Explicit commit SHA to build.' }).exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      })
      .exactOptional(),
    invertRegex: z
      .boolean()
      .meta({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      })
      .exactOptional(),
    repoName: z
      .string()
      .meta({ description: 'Name of the Cloud Source Repository.' })
      .exactOptional(),
    substitutions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      })
      .exactOptional(),
    tagName: z
      .string()
      .meta({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in a Google Cloud Source Repository.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Location of the source in an archive file in Google Cloud Storage.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = z
  .object({
    bucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      })
      .exactOptional(),
    object: z
      .string()
      .meta({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = z
  .object({
    gitSource: ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema.meta({
      description: 'If provided, get the source from this Git repository.',
    }).exactOptional(),
    repoSource: ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.meta({
      description: 'If provided, get the source from this location in a Cloud Source Repository.',
    }).exactOptional(),
    storageSource: ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.meta({
      description: 'If provided, get the source from this location in Google Cloud Storage.',
    }).exactOptional(),
    storageSourceManifest:
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.meta({
        description:
          'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
      }).exactOptional(),
  })
  .meta({ description: 'Location of the source in a supported storage service.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Source = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = z
  .object({
    fileHashes: z
      .record(z.string(), ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema)
      .meta({
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      })
      .exactOptional(),
    resolvedRepoSource: ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema.meta({
      description:
        "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
    }).exactOptional(),
    resolvedStorageSource: ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema.meta({
      description:
        "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
    }).exactOptional(),
    resolvedStorageSourceManifest:
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema.meta({
        description:
          "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
      }).exactOptional(),
  })
  .meta({
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = z
  .object({
    allowExitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      })
      .exactOptional(),
    allowFailure: z
      .boolean()
      .meta({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      })
      .exactOptional(),
    args: z
      .array(z.string())
      .meta({
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      })
      .exactOptional(),
    dir: z
      .string()
      .meta({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      })
      .exactOptional(),
    env: z
      .array(z.string())
      .meta({
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      })
      .exactOptional(),
    exitCode: z
      .int32()
      .meta({ description: 'Output only. Return code from running the step.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      })
      .exactOptional(),
    pullTiming: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description:
        "Output only. Stores timing information for pulling this build step's builder image only.",
      readOnly: true,
    }).exactOptional(),
    script: z
      .string()
      .meta({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      })
      .exactOptional(),
    secretEnv: z
      .array(z.string())
      .meta({
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({
        description:
          'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
        readOnly: true,
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      })
      .exactOptional(),
    timing: ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema.meta({
      description: 'Output only. Stores timing information for executing this build step.',
      readOnly: true,
    }).exactOptional(),
    volumes: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema)
      .meta({
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      })
      .exactOptional(),
    waitFor: z
      .array(z.string())
      .meta({
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A step in the build pipeline.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = z
  .object({
    priority: z
      .enum(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT'])
      .meta({ description: 'The priority for this warning.' })
      .exactOptional(),
    text: z.string().meta({ description: 'Explanation of the warning generated.' }).exactOptional(),
  })
  .meta({ description: 'A non-fatal problem encountered during the execution of the build.' })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = z
  .object({
    approval: ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema.meta({
      description:
        "Output only. Describes this build's approval configuration, status, and result.",
      readOnly: true,
    }).exactOptional(),
    artifacts: ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema.meta({
      description:
        'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
    }).exactOptional(),
    availableSecrets: ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema.meta({
      description: 'Secrets and secret environment variables.',
    }).exactOptional(),
    buildTriggerId: z
      .string()
      .meta({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      })
      .exactOptional(),
    failureInfo: ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema.meta({
      description: 'Output only. Contains information about the build when status=FAILURE.',
      readOnly: true,
    }).exactOptional(),
    finishTime: z
      .string()
      .meta({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. Unique identifier of the build.', readOnly: true })
      .exactOptional(),
    images: z
      .array(z.string())
      .meta({
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      })
      .exactOptional(),
    logUrl: z
      .string()
      .meta({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      })
      .exactOptional(),
    logsBucket: z
      .string()
      .meta({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      })
      .exactOptional(),
    options: ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema.meta({
      description: 'Special options for this build.',
    }).exactOptional(),
    projectId: z
      .string()
      .meta({ description: 'Output only. ID of the project.', readOnly: true })
      .exactOptional(),
    queueTtl: z
      .string()
      .meta({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      })
      .exactOptional(),
    results: ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema.meta({
      description: 'Output only. Results of the build.',
      readOnly: true,
    }).exactOptional(),
    secrets: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema)
      .meta({
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      })
      .exactOptional(),
    source: ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema.meta({
      description: 'The location of the source files to build.',
    }).exactOptional(),
    sourceProvenance: ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema.meta({
      description: 'Output only. A permanent fixed identifier for source.',
      readOnly: true,
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({ description: 'Output only. Status of the build.', readOnly: true })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      })
      .exactOptional(),
    steps: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema)
      .meta({ description: 'Required. The operations to be performed on the workspace.' })
      .exactOptional(),
    substitutions: z
      .record(z.string(), z.string())
      .meta({ description: 'Substitutions data for `Build` resource.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags for annotation of a `Build`. These are not docker tags.' })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
      })
      .exactOptional(),
    timing: z
      .record(z.string(), ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema)
      .meta({
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      })
      .exactOptional(),
    warnings: z
      .array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema)
      .meta({
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  })

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Build = z.infer<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema
>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FixableTotalByDigestSchema = z
  .object({
    fixableCount: z
      .string()
      .meta({ description: 'The number of fixable vulnerabilities associated with this resource.' })
      .exactOptional(),
    resource: ResourceSchema.meta({ description: 'The affected resource.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
      .meta({
        description:
          'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
      })
      .exactOptional(),
    totalCount: z
      .string()
      .meta({ description: 'The total number of vulnerabilities associated with this resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Per resource and severity counts of fixable and total vulnerabilities.' })

export type FixableTotalByDigest = z.infer<typeof FixableTotalByDigestSchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time this operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time that this operation was marked completed or failed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
  })

export type GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata = z.infer<
  typeof GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema
>

export const ListNoteOccurrencesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to provide to skip to a particular spot in the list.' })
      .exactOptional(),
    occurrences: z
      .array(OccurrenceSchema)
      .meta({ description: 'The occurrences attached to the specified note.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing occurrences for a note.' })

export type ListNoteOccurrencesResponse = z.infer<typeof ListNoteOccurrencesResponseSchema>

export const ListNotesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      })
      .exactOptional(),
    notes: z.array(NoteSchema).meta({ description: 'The notes requested.' }).exactOptional(),
  })
  .meta({ description: 'Response for listing notes.' })

export type ListNotesResponse = z.infer<typeof ListNotesResponseSchema>

export const ListOccurrencesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      })
      .exactOptional(),
    occurrences: z
      .array(OccurrenceSchema)
      .meta({ description: 'The occurrences requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for listing occurrences.' })

export type ListOccurrencesResponse = z.infer<typeof ListOccurrencesResponseSchema>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const VulnerabilityOccurrencesSummarySchema = z
  .object({
    counts: z
      .array(FixableTotalByDigestSchema)
      .meta({
        description: 'A listing by resource of the number of fixable and total vulnerabilities.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A summary of how many vulnerability occurrences there are per resource and severity type.',
  })

export type VulnerabilityOccurrencesSummary = z.infer<typeof VulnerabilityOccurrencesSummarySchema>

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
  param: z.object({ name: z.string() }),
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
  response: OccurrenceSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: OccurrenceSchema,
  response: OccurrenceSchema,
})

export const getV1beta1NameNotesHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: NoteSchema,
})

export const getV1beta1NameOccurrencesHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNoteOccurrencesResponseSchema,
})

export const getV1beta1ParentNotesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNotesResponseSchema,
})

export const postV1beta1ParentNotesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    noteId: z.string().exactOptional(),
  }),
  json: NoteSchema,
  response: NoteSchema,
})

export const postV1beta1ParentNotesBatchCreateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: BatchCreateNotesRequestSchema,
  response: BatchCreateNotesResponseSchema,
})

export const getV1beta1ParentOccurrencesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOccurrencesResponseSchema,
})

export const postV1beta1ParentOccurrencesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: OccurrenceSchema,
  response: OccurrenceSchema,
})

export const postV1beta1ParentOccurrencesBatchCreateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: BatchCreateOccurrencesRequestSchema,
  response: BatchCreateOccurrencesResponseSchema,
})

export const getV1beta1ParentOccurrencesVulnerabilitySummaryHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
  }),
  response: VulnerabilityOccurrencesSummarySchema,
})

export const postV1beta1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1beta1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})
