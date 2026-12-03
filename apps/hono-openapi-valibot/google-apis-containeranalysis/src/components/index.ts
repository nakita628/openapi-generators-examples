import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AliasContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kind: v.pipe(
          v.picklist(['KIND_UNSPECIFIED', 'FIXED', 'MOVABLE', 'OTHER']),
          v.description('The alias kind.'),
        ),
        name: v.pipe(v.string(), v.description('The alias name.')),
      }),
    ),
    v.description('An alias to a repo revision.'),
  ),
  v.metadata({ ref: 'AliasContext' }),
)

export type AliasContext = v.InferOutput<typeof AliasContextSchema>

export const AnalysisCompletedSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ analysisType: v.array(v.string()) })),
    v.description(
      'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
    ),
  ),
  v.metadata({ ref: 'AnalysisCompleted' }),
)

export type AnalysisCompleted = v.InferOutput<typeof AnalysisCompletedSchema>

export const ArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checksum: v.pipe(
          v.string(),
          v.description(
            'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
          ),
        ),
        names: v.pipe(
          v.array(v.string()),
          v.description(
            'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
          ),
        ),
      }),
    ),
    v.description('Artifact describes a build product.'),
  ),
  v.metadata({ ref: 'Artifact' }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactHashesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ sha256: v.string() })),
    v.description('Defines a hash object for use in Materials and Products.'),
  ),
  v.metadata({ ref: 'ArtifactHashes' }),
)

export type ArtifactHashes = v.InferOutput<typeof ArtifactHashesSchema>

export const ArtifactRuleSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ artifactRule: v.array(v.string()) })),
    v.description('Defines an object to declare an in-toto artifact rule'),
  ),
  v.metadata({ ref: 'ArtifactRule' }),
)

export type ArtifactRule = v.InferOutput<typeof ArtifactRuleSchema>

export const JustificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.pipe(
          v.string(),
          v.description('Additional details on why this justification was chosen.'),
        ),
        justificationType: v.pipe(
          v.picklist([
            'JUSTIFICATION_TYPE_UNSPECIFIED',
            'COMPONENT_NOT_PRESENT',
            'VULNERABLE_CODE_NOT_PRESENT',
            'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH',
            'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY',
            'INLINE_MITIGATIONS_ALREADY_EXIST',
          ]),
          v.description('The justification type for this vulnerability.'),
        ),
      }),
    ),
    v.description(
      'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
    ),
  ),
  v.metadata({ ref: 'Justification' }),
)

export type Justification = v.InferOutput<typeof JustificationSchema>

export const RelatedUrlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description('Label to describe usage of the URL.')),
        url: v.pipe(v.string(), v.description('Specific URL associated with the resource.')),
      }),
    ),
    v.description('Metadata for any related URL information.'),
  ),
  v.metadata({ ref: 'RelatedUrl' }),
)

export type RelatedUrl = v.InferOutput<typeof RelatedUrlSchema>

export const RemediationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.pipe(
          v.string(),
          v.description('Contains a comprehensive human-readable discussion of the remediation.'),
        ),
        remediationType: v.pipe(
          v.picklist([
            'REMEDIATION_TYPE_UNSPECIFIED',
            'MITIGATION',
            'NO_FIX_PLANNED',
            'NONE_AVAILABLE',
            'VENDOR_FIX',
            'WORKAROUND',
          ]),
          v.description('The type of remediation that can be applied.'),
        ),
        remediationUri: v.pipe(
          RelatedUrlSchema,
          v.description('Contains the URL where to obtain the remediation.'),
        ),
      }),
    ),
    v.description('Specifies details on how to handle (and presumably, fix) a vulnerability.'),
  ),
  v.metadata({ ref: 'Remediation' }),
)

export type Remediation = v.InferOutput<typeof RemediationSchema>

export const AssessmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cve: v.pipe(
          v.string(),
          v.description(
            'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
          ),
        ),
        impacts: v.pipe(
          v.array(v.string()),
          v.description(
            'Contains information about the impact of this vulnerability, this will change with time.',
          ),
        ),
        justification: v.pipe(
          JustificationSchema,
          v.description(
            'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
          ),
        ),
        longDescription: v.pipe(v.string(), v.description('A detailed description of this Vex.')),
        relatedUris: v.pipe(
          v.array(RelatedUrlSchema),
          v.description(
            'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
          ),
        ),
        remediations: v.pipe(
          v.array(RemediationSchema),
          v.description(
            'Specifies details on how to handle (and presumably, fix) a vulnerability.',
          ),
        ),
        shortDescription: v.pipe(
          v.string(),
          v.description('A one sentence description of this Vex.'),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'AFFECTED',
            'NOT_AFFECTED',
            'FIXED',
            'UNDER_INVESTIGATION',
          ]),
          v.description('Provides the state of this Vulnerability assessment.'),
        ),
      }),
    ),
    v.description(
      'Assessment provides all information that is related to a single vulnerability for this product.',
    ),
  ),
  v.metadata({ ref: 'Assessment' }),
)

export type Assessment = v.InferOutput<typeof AssessmentSchema>

export const SignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        publicKeyId: v.pipe(
          v.string(),
          v.description(
            'The identifier for the public key that verifies this signature. * The `public_key_id` is required. * The `public_key_id` SHOULD be an RFC3986 conformant URI. * When possible, the `public_key_id` SHOULD be an immutable reference, such as a cryptographic digest. Examples of valid `public_key_id`s: OpenPGP V4 public key fingerprint: * "openpgp4fpr:74FAF3B861BDA0870C7B6DEF607E48D2A663AEEA" See https://www.iana.org/assignments/uri-schemes/prov/openpgp4fpr for more details on this scheme. RFC6920 digest-named SubjectPublicKeyInfo (digest of the DER serialization): * "ni:///sha-256;cD9o9Cq6LG3jD0iKXqEi_vdjJGecm_iXkbqVoScViaU" * "nih:///sha-256;703f68f42aba2c6de30f488a5ea122fef76324679c9bf89791ba95a1271589a5"',
          ),
        ),
        signature: v.pipe(
          v.string(),
          v.description(
            'The content of the signature, an opaque bytestring. The payload that this signature verifies MUST be unambiguously provided with the Signature during verification. A wrapper message might provide the payload explicitly. Alternatively, a message might have a canonical serialization that can always be unambiguously computed to derive the payload.',
          ),
        ),
      }),
    ),
    v.description(
      'Verifiers (e.g. Kritis implementations) MUST verify signatures with respect to the trust anchors defined in policy (e.g. a Kritis policy). Typically this means that the verifier has been configured with a map from `public_key_id` to public key material (and any required parameters, e.g. signing algorithm). In particular, verification implementations MUST NOT treat the signature `public_key_id` as anything more than a key lookup hint. The `public_key_id` DOES NOT validate or authenticate a public key; it only provides a mechanism for quickly selecting a public key ALREADY CONFIGURED on the verifier through a trusted channel. Verification implementations MUST reject signatures in any of the following circumstances: * The `public_key_id` is not recognized by the verifier. * The public key that `public_key_id` refers to does not verify the signature with respect to the payload. The `signature` contents SHOULD NOT be "attached" (where the payload is included with the serialized `signature` bytes). Verifiers MUST ignore any "attached" payload and only verify signatures with respect to explicitly provided payload (e.g. a `payload` field on the proto message that holds this Signature, or the canonical serialization of the proto message that holds this signature).',
    ),
  ),
  v.metadata({ ref: 'Signature' }),
)

export type Signature = v.InferOutput<typeof SignatureSchema>

export const GenericSignedAttestationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentType: v.pipe(
          v.picklist(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON']),
          v.description(
            'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
          ),
        ),
        serializedPayload: v.pipe(
          v.string(),
          v.description(
            'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
          ),
        ),
        signatures: v.pipe(
          v.array(SignatureSchema),
          v.description(
            'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
          ),
        ),
      }),
    ),
    v.description(
      'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
    ),
  ),
  v.metadata({ ref: 'GenericSignedAttestation' }),
)

export type GenericSignedAttestation = v.InferOutput<typeof GenericSignedAttestationSchema>

export const PgpSignedAttestationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentType: v.pipe(
          v.picklist(['CONTENT_TYPE_UNSPECIFIED', 'SIMPLE_SIGNING_JSON']),
          v.description(
            'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
          ),
        ),
        pgpKeyId: v.pipe(
          v.string(),
          v.description(
            'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
          ),
        ),
        signature: v.pipe(
          v.string(),
          v.description(
            'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
          ),
        ),
      }),
    ),
    v.description(
      'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
    ),
  ),
  v.metadata({ ref: 'PgpSignedAttestation' }),
)

export type PgpSignedAttestation = v.InferOutput<typeof PgpSignedAttestationSchema>

export const AttestationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericSignedAttestation: GenericSignedAttestationSchema,
        pgpSignedAttestation: v.pipe(
          PgpSignedAttestationSchema,
          v.description('A PGP signed attestation.'),
        ),
      }),
    ),
    v.description(
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
    ),
  ),
  v.metadata({ ref: 'Attestation' }),
)

export type Attestation = v.InferOutput<typeof AttestationSchema>

export const HintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        humanReadableName: v.pipe(
          v.string(),
          v.description(
            'Required. The human readable name of this attestation authority, for example "qa".',
          ),
        ),
      }),
    ),
    v.description(
      'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
    ),
  ),
  v.metadata({ ref: 'Hint' }),
)

export type Hint = v.InferOutput<typeof HintSchema>

export const AuthoritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hint: v.pipe(
          HintSchema,
          v.description('Hint hints at the purpose of the attestation authority.'),
        ),
      }),
    ),
    v.description(
      'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
    ),
  ),
  v.metadata({ ref: 'Authority' }),
)

export type Authority = v.InferOutput<typeof AuthoritySchema>

export const FingerprintSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        v1Name: v.pipe(
          v.string(),
          v.description(
            "Required. The layer ID of the final layer in the Docker image's v1 representation.",
          ),
        ),
        v2Blob: v.pipe(
          v.array(v.string()),
          v.description('Required. The ordered list of v2 blobs that represent a given image.'),
        ),
        v2Name: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
          ),
        ),
      }),
    ),
    v.description('A set of properties that uniquely identify a given Docker image.'),
  ),
  v.metadata({ ref: 'Fingerprint' }),
)

export type Fingerprint = v.InferOutput<typeof FingerprintSchema>

export const BasisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fingerprint: v.pipe(
          FingerprintSchema,
          v.description('Required. Immutable. The fingerprint of the base image.'),
        ),
        resourceUrl: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
          ),
        ),
      }),
    ),
    v.description(
      'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
    ),
  ),
  v.metadata({ ref: 'Basis' }),
)

export type Basis = v.InferOutput<typeof BasisSchema>

export const BuildSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        keyId: v.pipe(
          v.string(),
          v.description(
            'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
          ),
        ),
        keyType: v.pipe(
          v.picklist(['KEY_TYPE_UNSPECIFIED', 'PGP_ASCII_ARMORED', 'PKIX_PEM']),
          v.description(
            'The type of the key, either stored in `public_key` or referenced in `key_id`.',
          ),
        ),
        publicKey: v.pipe(
          v.string(),
          v.description(
            'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
          ),
        ),
        signature: v.pipe(
          v.string(),
          v.description(
            'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
          ),
        ),
      }),
    ),
    v.description('Message encapsulating the signature of the verified build.'),
  ),
  v.metadata({ ref: 'BuildSignature' }),
)

export type BuildSignature = v.InferOutput<typeof BuildSignatureSchema>

export const BuildSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        builderVersion: v.pipe(
          v.string(),
          v.description('Required. Immutable. Version of the builder which produced this build.'),
        ),
        signature: v.pipe(
          BuildSignatureSchema,
          v.description(
            'Signature of the build in occurrences pointing to this build note containing build details.',
          ),
        ),
      }),
    ),
    v.description(
      "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
    ),
  ),
  v.metadata({ ref: 'Build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const DeployableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceUri: v.pipe(
          v.array(v.string()),
          v.description('Required. Resource URI for the artifact being deployed.'),
        ),
      }),
    ),
    v.description('An artifact that can be deployed in some runtime.'),
  ),
  v.metadata({ ref: 'Deployable' }),
)

export type Deployable = v.InferOutput<typeof DeployableSchema>

export const DiscoverySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisKind: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Required. Immutable. The kind of analysis that is handled by this discovery.',
          ),
        ),
      }),
    ),
    v.description(
      "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
    ),
  ),
  v.metadata({ ref: 'Discovery' }),
)

export type Discovery = v.InferOutput<typeof DiscoverySchema>

export const SigningKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        keyId: v.pipe(v.string(), v.description('key_id is an identifier for the signing key.')),
        keyScheme: v.pipe(
          v.string(),
          v.description(
            'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
          ),
        ),
        keyType: v.pipe(
          v.string(),
          v.description(
            'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
          ),
        ),
        publicKeyValue: v.pipe(
          v.string(),
          v.description('This field contains the actual public key.'),
        ),
      }),
    ),
    v.description(
      'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
    ),
  ),
  v.metadata({ ref: 'SigningKey' }),
)

export type SigningKey = v.InferOutput<typeof SigningKeySchema>

export const InTotoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expectedCommand: v.pipe(
          v.array(v.string()),
          v.description('This field contains the expected command used to perform the step.'),
        ),
        expectedMaterials: v.pipe(
          v.array(ArtifactRuleSchema),
          v.description(
            'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
          ),
        ),
        expectedProducts: v.array(ArtifactRuleSchema),
        signingKeys: v.pipe(
          v.array(SigningKeySchema),
          v.description(
            'This field contains the public keys that can be used to verify the signatures on the step metadata.',
          ),
        ),
        stepName: v.pipe(
          v.string(),
          v.description('This field identifies the name of the step in the supply chain.'),
        ),
        threshold: v.pipe(
          v.string(),
          v.description(
            "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
          ),
        ),
      }),
    ),
    v.description(
      'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
    ),
  ),
  v.metadata({ ref: 'InToto' }),
)

export type InToto = v.InferOutput<typeof InTotoSchema>

export const DigestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        algo: v.pipe(v.string(), v.description('`SHA1`, `SHA512` etc.')),
        digestBytes: v.pipe(v.string(), v.description('Value of the digest.')),
      }),
    ),
    v.description('Digest information.'),
  ),
  v.metadata({ ref: 'Digest' }),
)

export type Digest = v.InferOutput<typeof DigestSchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        epoch: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Used to correct mistakes in the version numbering scheme.'),
        ),
        inclusive: v.pipe(
          v.boolean(),
          v.description(
            'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
          ),
        ),
        kind: v.pipe(
          v.picklist(['VERSION_KIND_UNSPECIFIED', 'NORMAL', 'MINIMUM', 'MAXIMUM']),
          v.description(
            'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required only when version kind is NORMAL. The main part of the version name.',
          ),
        ),
        revision: v.pipe(
          v.string(),
          v.description('The iteration of the package build from the above version.'),
        ),
      }),
    ),
    v.description('Version contains structured information about the version of a package.'),
  ),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        architecture: v.pipe(
          v.picklist(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']),
          v.description(
            'The CPU architecture for which packages in this distribution channel were built.',
          ),
        ),
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The distribution channel-specific description of this package.'),
        ),
        latestVersion: v.pipe(
          VersionSchema,
          v.description(
            'The latest available version of this package in this distribution channel.',
          ),
        ),
        maintainer: v.pipe(
          v.string(),
          v.description('A freeform string denoting the maintainer of this package.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('The distribution channel-specific homepage for this package.'),
        ),
      }),
    ),
    v.description(
      "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
    ),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const LicenseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(v.string(), v.description('Comments')),
        expression: v.pipe(
          v.string(),
          v.description(
            'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
          ),
        ),
      }),
    ),
    v.description('License information.'),
  ),
  v.metadata({ ref: 'License' }),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const PackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        architecture: v.pipe(
          v.picklist(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']),
          v.description(
            'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
          ),
        ),
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
          ),
        ),
        description: v.pipe(v.string(), v.description('The description of this package.')),
        digest: v.pipe(
          v.array(DigestSchema),
          v.description(
            'Hash value, typically a file digest, that allows unique identification a specific package.',
          ),
        ),
        distribution: v.pipe(
          v.array(DistributionSchema),
          v.description('The various channels by which a package is distributed.'),
        ),
        license: v.pipe(
          LicenseSchema,
          v.description('Licenses that have been declared by the authors of the package.'),
        ),
        maintainer: v.pipe(
          v.string(),
          v.description('A freeform text denoting the maintainer of this package.'),
        ),
        name: v.pipe(v.string(), v.description('Required. Immutable. The name of the package.')),
        packageType: v.pipe(
          v.string(),
          v.description(
            'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
          ),
        ),
        url: v.pipe(v.string(), v.description('The homepage for this package.')),
        version: v.pipe(VersionSchema, v.description('The version of the package.')),
      }),
    ),
    v.description('Package represents a particular package version.'),
  ),
  v.metadata({ ref: 'Package' }),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const DocumentNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataLicence: v.pipe(
          v.string(),
          v.description(
            'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
          ),
        ),
        spdxVersion: v.pipe(
          v.string(),
          v.description(
            'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
          ),
        ),
      }),
    ),
    v.description(
      'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
    ),
  ),
  v.metadata({ ref: 'DocumentNote' }),
)

export type DocumentNote = v.InferOutput<typeof DocumentNoteSchema>

export const SBOMReferenceNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        format: v.pipe(
          v.string(),
          v.description('The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...'),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
          ),
        ),
      }),
    ),
    v.description('The note representing an SBOM reference.'),
  ),
  v.metadata({ ref: 'SBOMReferenceNote' }),
)

export type SBOMReferenceNote = v.InferOutput<typeof SBOMReferenceNoteSchema>

export const FileNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        checksum: v.pipe(
          v.array(v.string()),
          v.description(
            'Provide a unique identifier to match analysis information on each specific file in a package',
          ),
        ),
        fileType: v.pipe(
          v.picklist([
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
          ]),
          v.description('This field provides information about the type of file identified'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Identify the full path and filename that corresponds to the file information in this section',
          ),
        ),
      }),
    ),
    v.description(
      'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
    ),
  ),
  v.metadata({ ref: 'FileNote' }),
)

export type FileNote = v.InferOutput<typeof FileNoteSchema>

export const ExternalRefSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.picklist([
            'CATEGORY_UNSPECIFIED',
            'SECURITY',
            'PACKAGE_MANAGER',
            'PERSISTENT_ID',
            'OTHER',
          ]),
          v.description(
            'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
          ),
        ),
        comment: v.pipe(
          v.string(),
          v.description('Human-readable information about the purpose and target of the reference'),
        ),
        locator: v.pipe(
          v.string(),
          v.description(
            'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description("Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)"),
        ),
      }),
    ),
    v.description(
      'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
    ),
  ),
  v.metadata({ ref: 'ExternalRef' }),
)

export type ExternalRef = v.InferOutput<typeof ExternalRefSchema>

export const PackageInfoNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analyzed: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
          ),
        ),
        attribution: v.pipe(
          v.string(),
          v.description(
            'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
          ),
        ),
        checksum: v.pipe(
          v.string(),
          v.description(
            'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
          ),
        ),
        copyright: v.pipe(
          v.string(),
          v.description(
            'Identify the copyright holders of the package, as well as any dates present',
          ),
        ),
        detailedDescription: v.pipe(
          v.string(),
          v.description('A more detailed description of the package'),
        ),
        downloadLocation: v.pipe(
          v.string(),
          v.description(
            'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
          ),
        ),
        externalRefs: v.pipe(v.array(ExternalRefSchema), v.description('ExternalRef')),
        filesLicenseInfo: v.pipe(
          v.array(v.string()),
          v.description(
            'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
          ),
        ),
        homePage: v.pipe(
          v.string(),
          v.description(
            "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
          ),
        ),
        licenseDeclared: v.pipe(
          LicenseSchema,
          v.description('List the licenses that have been declared by the authors of the package'),
        ),
        originator: v.pipe(
          v.string(),
          v.description(
            'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
          ),
        ),
        packageType: v.pipe(
          v.string(),
          v.description('The type of package: OS, MAVEN, GO, GO_STDLIB, etc.'),
        ),
        summaryDescription: v.pipe(v.string(), v.description('A short description of the package')),
        supplier: v.pipe(
          v.string(),
          v.description(
            'Identify the actual distribution source for the package/directory identified in the SPDX file',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('Identify the full name of the package as given by the Package Originator'),
        ),
        verificationCode: v.pipe(
          v.string(),
          v.description(
            'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
          ),
        ),
        version: v.pipe(v.string(), v.description('Identify the version of the package')),
      }),
    ),
    v.description(
      'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
    ),
  ),
  v.metadata({ ref: 'PackageInfoNote' }),
)

export type PackageInfoNote = v.InferOutput<typeof PackageInfoNoteSchema>

export const RelationshipNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of relationship between the source and target SPDX elements'),
        ),
      }),
    ),
    v.description(
      'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
    ),
  ),
  v.metadata({ ref: 'RelationshipNote' }),
)

export type RelationshipNote = v.InferOutput<typeof RelationshipNoteSchema>

export const CVSSSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attackComplexity: v.pipe(
          v.picklist([
            'ATTACK_COMPLEXITY_UNSPECIFIED',
            'ATTACK_COMPLEXITY_LOW',
            'ATTACK_COMPLEXITY_HIGH',
            'ATTACK_COMPLEXITY_MEDIUM',
          ]),
          v.description('Defined in CVSS v3, CVSS v2'),
        ),
        attackVector: v.pipe(
          v.picklist([
            'ATTACK_VECTOR_UNSPECIFIED',
            'ATTACK_VECTOR_NETWORK',
            'ATTACK_VECTOR_ADJACENT',
            'ATTACK_VECTOR_LOCAL',
            'ATTACK_VECTOR_PHYSICAL',
          ]),
          v.description(
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
          ),
        ),
        authentication: v.pipe(
          v.picklist([
            'AUTHENTICATION_UNSPECIFIED',
            'AUTHENTICATION_MULTIPLE',
            'AUTHENTICATION_SINGLE',
            'AUTHENTICATION_NONE',
          ]),
          v.description('Defined in CVSS v2'),
        ),
        availabilityImpact: v.pipe(
          v.picklist([
            'IMPACT_UNSPECIFIED',
            'IMPACT_HIGH',
            'IMPACT_LOW',
            'IMPACT_NONE',
            'IMPACT_PARTIAL',
            'IMPACT_COMPLETE',
          ]),
          v.description('Defined in CVSS v3, CVSS v2'),
        ),
        baseScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The base score is a function of the base metric scores.'),
        ),
        confidentialityImpact: v.pipe(
          v.picklist([
            'IMPACT_UNSPECIFIED',
            'IMPACT_HIGH',
            'IMPACT_LOW',
            'IMPACT_NONE',
            'IMPACT_PARTIAL',
            'IMPACT_COMPLETE',
          ]),
          v.description('Defined in CVSS v3, CVSS v2'),
        ),
        exploitabilityScore: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        impactScore: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        integrityImpact: v.pipe(
          v.picklist([
            'IMPACT_UNSPECIFIED',
            'IMPACT_HIGH',
            'IMPACT_LOW',
            'IMPACT_NONE',
            'IMPACT_PARTIAL',
            'IMPACT_COMPLETE',
          ]),
          v.description('Defined in CVSS v3, CVSS v2'),
        ),
        privilegesRequired: v.pipe(
          v.picklist([
            'PRIVILEGES_REQUIRED_UNSPECIFIED',
            'PRIVILEGES_REQUIRED_NONE',
            'PRIVILEGES_REQUIRED_LOW',
            'PRIVILEGES_REQUIRED_HIGH',
          ]),
          v.description('Defined in CVSS v3'),
        ),
        scope: v.pipe(
          v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']),
          v.description('Defined in CVSS v3'),
        ),
        userInteraction: v.pipe(
          v.picklist([
            'USER_INTERACTION_UNSPECIFIED',
            'USER_INTERACTION_NONE',
            'USER_INTERACTION_REQUIRED',
          ]),
          v.description('Defined in CVSS v3'),
        ),
      }),
    ),
    v.description(
      'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
    ),
  ),
  v.metadata({ ref: 'CVSS' }),
)

export type CVSS = v.InferOutput<typeof CVSSSchema>

export const CVSSv3Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attackComplexity: v.picklist([
          'ATTACK_COMPLEXITY_UNSPECIFIED',
          'ATTACK_COMPLEXITY_LOW',
          'ATTACK_COMPLEXITY_HIGH',
        ]),
        attackVector: v.pipe(
          v.picklist([
            'ATTACK_VECTOR_UNSPECIFIED',
            'ATTACK_VECTOR_NETWORK',
            'ATTACK_VECTOR_ADJACENT',
            'ATTACK_VECTOR_LOCAL',
            'ATTACK_VECTOR_PHYSICAL',
          ]),
          v.description(
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
          ),
        ),
        availabilityImpact: v.picklist([
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
        ]),
        baseScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The base score is a function of the base metric scores.'),
        ),
        confidentialityImpact: v.picklist([
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
        ]),
        exploitabilityScore: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        impactScore: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        integrityImpact: v.picklist([
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
        ]),
        privilegesRequired: v.picklist([
          'PRIVILEGES_REQUIRED_UNSPECIFIED',
          'PRIVILEGES_REQUIRED_NONE',
          'PRIVILEGES_REQUIRED_LOW',
          'PRIVILEGES_REQUIRED_HIGH',
        ]),
        scope: v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']),
        userInteraction: v.picklist([
          'USER_INTERACTION_UNSPECIFIED',
          'USER_INTERACTION_NONE',
          'USER_INTERACTION_REQUIRED',
        ]),
      }),
    ),
    v.description(
      'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
    ),
  ),
  v.metadata({ ref: 'CVSSv3' }),
)

export type CVSSv3 = v.InferOutput<typeof CVSSv3Schema>

export const VulnerabilityLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
          ),
        ),
        package: v.pipe(v.string(), v.description('Required. The package being described.')),
        version: v.pipe(
          VersionSchema,
          v.description('Required. The version of the package being described.'),
        ),
      }),
    ),
    v.description('The location of the vulnerability.'),
  ),
  v.metadata({ ref: 'VulnerabilityLocation' }),
)

export type VulnerabilityLocation = v.InferOutput<typeof VulnerabilityLocationSchema>

export const DetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('A vendor-specific description of this note.'),
        ),
        fixedLocation: v.pipe(
          VulnerabilityLocationSchema,
          v.description('The fix for this specific package version.'),
        ),
        isObsolete: v.pipe(
          v.boolean(),
          v.description(
            'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
          ),
        ),
        maxAffectedVersion: v.pipe(
          VersionSchema,
          v.description('The max version of the package in which the vulnerability exists.'),
        ),
        minAffectedVersion: v.pipe(
          VersionSchema,
          v.description('The min version of the package in which the vulnerability exists.'),
        ),
        package: v.pipe(
          v.string(),
          v.description('Required. The name of the package where the vulnerability was found.'),
        ),
        packageType: v.pipe(
          v.string(),
          v.description(
            'The type of package; whether native or non native(ruby gems, node.js packages etc).',
          ),
        ),
        severityName: v.pipe(
          v.string(),
          v.description('The severity (eg: distro assigned severity) for this vulnerability.'),
        ),
        source: v.pipe(
          v.string(),
          v.description('The source from which the information in this Detail was obtained.'),
        ),
        sourceUpdateTime: v.pipe(
          v.string(),
          v.description(
            'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
          ),
        ),
        vendor: v.pipe(v.string(), v.description('The name of the vendor of the product.')),
      }),
    ),
    v.description(
      'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
    ),
  ),
  v.metadata({ ref: 'Detail' }),
)

export type Detail = v.InferOutput<typeof DetailSchema>

export const KnowledgeBaseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The KB name (generally of the form KB[0-9]+ i.e. KB123456).'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'KnowledgeBase' }),
)

export type KnowledgeBase = v.InferOutput<typeof KnowledgeBaseSchema>

export const WindowsDetailSchema = v.pipe(
  v.partial(
    v.object({
      cpeUri: v.pipe(
        v.string(),
        v.description(
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the vulnerability.')),
      fixingKbs: v.pipe(
        v.array(KnowledgeBaseSchema),
        v.description(
          "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
        ),
      ),
      name: v.pipe(v.string(), v.description('Required. The name of the vulnerability.')),
    }),
  ),
  v.metadata({ ref: 'WindowsDetail' }),
)

export type WindowsDetail = v.InferOutput<typeof WindowsDetailSchema>

export const VulnerabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cvssScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The CVSS score for this vulnerability.'),
        ),
        cvssV2: v.pipe(
          CVSSSchema,
          v.description('The full description of the CVSS for version 2.'),
        ),
        cvssV3: v.pipe(
          CVSSv3Schema,
          v.description('The full description of the CVSS for version 3.'),
        ),
        cvssVersion: v.pipe(
          v.picklist(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']),
          v.description('CVSS version used to populate cvss_score and severity.'),
        ),
        cwe: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
          ),
        ),
        details: v.pipe(
          v.array(DetailSchema),
          v.description(
            'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
          ),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description('Note provider assigned impact of the vulnerability.'),
        ),
        sourceUpdateTime: v.pipe(
          v.string(),
          v.description(
            'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
          ),
        ),
        windowsDetails: v.pipe(
          v.array(WindowsDetailSchema),
          v.description(
            "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
          ),
        ),
      }),
    ),
    v.description('Vulnerability provides metadata about a security vulnerability in a Note.'),
  ),
  v.metadata({ ref: 'Vulnerability' }),
)

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        genericUri: v.pipe(
          v.string(),
          v.description(
            'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the product.')),
      }),
    ),
    v.description('Product contains information about a product and how to uniquely identify it.'),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const PublisherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        issuingAuthority: v.pipe(
          v.string(),
          v.description(
            "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description("Name of the publisher. Examples: 'Google', 'Google Cloud Platform'."),
        ),
        publisherNamespace: v.pipe(
          v.string(),
          v.description(
            'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
          ),
        ),
      }),
    ),
    v.description('Publisher contains information about the publisher of this Note.'),
  ),
  v.metadata({ ref: 'Publisher' }),
)

export type Publisher = v.InferOutput<typeof PublisherSchema>

export const VulnerabilityAssessmentNoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assessment: v.pipe(
          AssessmentSchema,
          v.description('Represents a vulnerability assessment for the product.'),
        ),
        languageCode: v.pipe(
          v.string(),
          v.description(
            'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
          ),
        ),
        longDescription: v.pipe(v.string(), v.description('A detailed description of this Vex.')),
        product: v.pipe(ProductSchema, v.description('The product affected by this vex.')),
        publisher: v.pipe(PublisherSchema, v.description('Publisher details of this Note.')),
        shortDescription: v.pipe(
          v.string(),
          v.description('A one sentence description of this Vex.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the note. E.g. `Vex-Debian-11.4`')),
      }),
    ),
    v.description(
      "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
    ),
  ),
  v.metadata({ ref: 'VulnerabilityAssessmentNote' }),
)

export type VulnerabilityAssessmentNote = v.InferOutput<typeof VulnerabilityAssessmentNoteSchema>

export const NoteSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attestationAuthority: v.pipe(
          AuthoritySchema,
          v.description('A note describing an attestation role.'),
        ),
        baseImage: v.pipe(BasisSchema, v.description('A note describing a base image.')),
        build: v.pipe(
          BuildSchema,
          v.description('A note describing build provenance for a verifiable build.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time this note was created. This field can be used as a filter in list requests.',
          ),
        ),
        deployable: v.pipe(
          DeployableSchema,
          v.description('A note describing something that can be deployed.'),
        ),
        discovery: v.pipe(
          DiscoverySchema,
          v.description('A note describing the initial analysis of a resource.'),
        ),
        expirationTime: v.pipe(
          v.string(),
          v.description('Time of expiration for this note. Empty if note does not expire.'),
        ),
        intoto: v.pipe(InTotoSchema, v.description('A note describing an in-toto link.')),
        kind: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. The type of analysis. This field can be used as a filter in list requests.',
          ),
        ),
        longDescription: v.pipe(v.string(), v.description('A detailed description of this note.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
          ),
        ),
        package: v.pipe(
          PackageSchema,
          v.description('A note describing a package hosted by various package managers.'),
        ),
        relatedNoteNames: v.pipe(
          v.array(v.string()),
          v.description('Other notes related to this note.'),
        ),
        relatedUrl: v.pipe(
          v.array(RelatedUrlSchema),
          v.description('URLs associated with this note.'),
        ),
        sbom: v.pipe(
          DocumentNoteSchema,
          v.description('A note describing a software bill of materials.'),
        ),
        sbomReference: v.pipe(
          SBOMReferenceNoteSchema,
          v.description('A note describing an SBOM reference.'),
        ),
        shortDescription: v.pipe(
          v.string(),
          v.description('A one sentence description of this note.'),
        ),
        spdxFile: v.pipe(FileNoteSchema, v.description('A note describing an SPDX File.')),
        spdxPackage: v.pipe(
          PackageInfoNoteSchema,
          v.description('A note describing an SPDX Package.'),
        ),
        spdxRelationship: v.pipe(
          RelationshipNoteSchema,
          v.description('A note describing an SPDX File.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
          ),
        ),
        vulnerability: v.pipe(
          VulnerabilitySchema,
          v.description('A note describing a package vulnerability.'),
        ),
        vulnerabilityAssessment: v.pipe(
          VulnerabilityAssessmentNoteSchema,
          v.description('A note describing a vulnerability assessment.'),
        ),
      }),
    ),
    v.description('A type of analysis that can be done for a resource.'),
  ),
  v.metadata({ ref: 'Note' }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const BatchCreateNotesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notes: v.pipe(
          v.record(v.string(), NoteSchema),
          v.description(
            'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
          ),
        ),
      }),
    ),
    v.description('Request to create notes in batch.'),
  ),
  v.metadata({ ref: 'BatchCreateNotesRequest' }),
)

export type BatchCreateNotesRequest = v.InferOutput<typeof BatchCreateNotesRequestSchema>

export const BatchCreateNotesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notes: v.pipe(v.array(NoteSchema), v.description('The notes that were created.')),
      }),
    ),
    v.description('Response for creating notes in batch.'),
  ),
  v.metadata({ ref: 'BatchCreateNotesResponse' }),
)

export type BatchCreateNotesResponse = v.InferOutput<typeof BatchCreateNotesResponseSchema>

export const DetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attestation: v.pipe(
          AttestationSchema,
          v.description('Required. Attestation for the resource.'),
        ),
      }),
    ),
    v.description('Details of an attestation occurrence.'),
  ),
  v.metadata({ ref: 'Details' }),
)

export type Details = v.InferOutput<typeof DetailsSchema>

export const CommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        args: v.pipe(
          v.array(v.string()),
          v.description('Command-line arguments used when executing this command.'),
        ),
        dir: v.pipe(
          v.string(),
          v.description(
            'Working directory (relative to project source root) used when running this command.',
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description('Environment variables set before running this command.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
          ),
        ),
        waitFor: v.pipe(
          v.array(v.string()),
          v.description('The ID(s) of the command(s) that this command depends on.'),
        ),
      }),
    ),
    v.description('Command describes a step performed as part of the build pipeline.'),
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const ProjectRepoIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        projectId: v.pipe(v.string(), v.description('The ID of the project.')),
        repoName: v.pipe(
          v.string(),
          v.description('The name of the repo. Leave empty for the default repo.'),
        ),
      }),
    ),
    v.description(
      'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
    ),
  ),
  v.metadata({ ref: 'ProjectRepoId' }),
)

export type ProjectRepoId = v.InferOutput<typeof ProjectRepoIdSchema>

export const RepoIdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        projectRepoId: v.pipe(
          ProjectRepoIdSchema,
          v.description('A combination of a project ID and a repo name.'),
        ),
        uid: v.pipe(v.string(), v.description('A server-assigned, globally unique identifier.')),
      }),
    ),
    v.description('A unique identifier for a Cloud Repo.'),
  ),
  v.metadata({ ref: 'RepoId' }),
)

export type RepoId = v.InferOutput<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aliasContext: v.pipe(
          AliasContextSchema,
          v.description('An alias, which may be a branch or tag.'),
        ),
        repoId: v.pipe(RepoIdSchema, v.description('The ID of the repo.')),
        revisionId: v.pipe(v.string(), v.description('A revision ID.')),
      }),
    ),
    v.description(
      'A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.',
    ),
  ),
  v.metadata({ ref: 'CloudRepoSourceContext' }),
)

export type CloudRepoSourceContext = v.InferOutput<typeof CloudRepoSourceContextSchema>

export const GerritSourceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        aliasContext: v.pipe(
          AliasContextSchema,
          v.description('An alias, which may be a branch or tag.'),
        ),
        gerritProject: v.pipe(
          v.string(),
          v.description(
            'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
          ),
        ),
        hostUri: v.pipe(v.string(), v.description('The URI of a running Gerrit instance.')),
        revisionId: v.pipe(v.string(), v.description('A revision (commit) ID.')),
      }),
    ),
    v.description('A SourceContext referring to a Gerrit project.'),
  ),
  v.metadata({ ref: 'GerritSourceContext' }),
)

export type GerritSourceContext = v.InferOutput<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisionId: v.pipe(v.string(), v.description('Git commit hash.')),
        url: v.pipe(v.string(), v.description('Git repository URL.')),
      }),
    ),
    v.description(
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
    ),
  ),
  v.metadata({ ref: 'GitSourceContext' }),
)

export type GitSourceContext = v.InferOutput<typeof GitSourceContextSchema>

export const SourceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudRepo: v.pipe(
          CloudRepoSourceContextSchema,
          v.description('A SourceContext referring to a revision in a Google Cloud Source Repo.'),
        ),
        gerrit: v.pipe(
          GerritSourceContextSchema,
          v.description('A SourceContext referring to a Gerrit project.'),
        ),
        git: v.pipe(
          GitSourceContextSchema,
          v.description('A SourceContext referring to any third party Git repo (e.g., GitHub).'),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Labels with user defined metadata.'),
        ),
      }),
    ),
    v.description(
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
    ),
  ),
  v.metadata({ ref: 'SourceContext' }),
)

export type SourceContext = v.InferOutput<typeof SourceContextSchema>

export const HashSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['HASH_TYPE_UNSPECIFIED', 'SHA256', 'GO_MODULE_H1', 'SHA512']),
          v.description('Required. The type of hash that was performed.'),
        ),
        value: v.pipe(v.string(), v.description('Required. The hash value.')),
      }),
    ),
    v.description('Container message for hash values.'),
  ),
  v.metadata({ ref: 'Hash' }),
)

export type Hash = v.InferOutput<typeof HashSchema>

export const FileHashesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHash: v.pipe(
          v.array(HashSchema),
          v.description('Required. Collection of file hashes.'),
        ),
      }),
    ),
    v.description(
      'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
    ),
  ),
  v.metadata({ ref: 'FileHashes' }),
)

export type FileHashes = v.InferOutput<typeof FileHashesSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalContexts: v.pipe(
          v.array(SourceContextSchema),
          v.description(
            'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
          ),
        ),
        artifactStorageSourceUri: v.pipe(
          v.string(),
          v.description(
            'If provided, the input binary artifacts for the build came from this location.',
          ),
        ),
        context: v.pipe(
          SourceContextSchema,
          v.description('If provided, the source code used for the build came from this location.'),
        ),
        fileHashes: v.pipe(
          v.record(v.string(), FileHashesSchema),
          v.description(
            'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
          ),
        ),
      }),
    ),
    v.description('Source describes the location of the source used for the build.'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const BuildProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildOptions: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
          ),
        ),
        builderVersion: v.pipe(
          v.string(),
          v.description('Version string of the builder at the time this build was executed.'),
        ),
        builtArtifacts: v.pipe(v.array(ArtifactSchema), v.description('Output of the build.')),
        commands: v.pipe(v.array(CommandSchema), v.description('Commands requested by the build.')),
        createTime: v.pipe(v.string(), v.description('Time at which the build was created.')),
        creator: v.pipe(
          v.string(),
          v.description(
            "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.description('Time at which execution of the build was finished.'),
        ),
        id: v.pipe(v.string(), v.description('Required. Unique identifier of the build.')),
        logsUri: v.pipe(
          v.string(),
          v.description('URI where any logs for this provenance were written.'),
        ),
        projectId: v.pipe(v.string(), v.description('ID of the project.')),
        sourceProvenance: v.pipe(
          SourceSchema,
          v.description('Details of the Source input to the build.'),
        ),
        startTime: v.pipe(
          v.string(),
          v.description('Time at which execution of the build was started.'),
        ),
        triggerId: v.pipe(
          v.string(),
          v.description(
            'Trigger identifier if the build was triggered automatically; empty if not.',
          ),
        ),
      }),
    ),
    v.description(
      'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
    ),
  ),
  v.metadata({ ref: 'BuildProvenance' }),
)

export type BuildProvenance = v.InferOutput<typeof BuildProvenanceSchema>

export const GrafeasV1beta1BuildDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        provenance: v.pipe(
          BuildProvenanceSchema,
          v.description('Required. The actual provenance for the build.'),
        ),
        provenanceBytes: v.pipe(
          v.string(),
          v.description(
            'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
          ),
        ),
      }),
    ),
    v.description('Details of a build occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1BuildDetails' }),
)

export type GrafeasV1beta1BuildDetails = v.InferOutput<typeof GrafeasV1beta1BuildDetailsSchema>

export const DeploymentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description('Address of the runtime element hosting this deployment.'),
        ),
        config: v.pipe(v.string(), v.description('Configuration used to create this deployment.')),
        deployTime: v.pipe(
          v.string(),
          v.description('Required. Beginning of the lifetime of this deployment.'),
        ),
        platform: v.pipe(
          v.picklist(['PLATFORM_UNSPECIFIED', 'GKE', 'FLEX', 'CUSTOM']),
          v.description('Platform hosting this deployment.'),
        ),
        resourceUri: v.pipe(
          v.array(v.string()),
          v.description(
            'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
          ),
        ),
        undeployTime: v.pipe(v.string(), v.description('End of the lifetime of this deployment.')),
        userEmail: v.pipe(
          v.string(),
          v.description('Identity of the user that triggered this deployment.'),
        ),
      }),
    ),
    v.description('The period during which some deployable was active in a runtime.'),
  ),
  v.metadata({ ref: 'Deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const GrafeasV1beta1DeploymentDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deployment: v.pipe(
          DeploymentSchema,
          v.description('Required. Deployment history for the resource.'),
        ),
      }),
    ),
    v.description('Details of a deployment occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1DeploymentDetails' }),
)

export type GrafeasV1beta1DeploymentDetails = v.InferOutput<
  typeof GrafeasV1beta1DeploymentDetailsSchema
>

export const LayerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
          v.string(),
          v.description('The recovered arguments to the Dockerfile directive.'),
        ),
        directive: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Required. The recovered Dockerfile directive used to construct this layer.',
          ),
        ),
      }),
    ),
    v.description('Layer holds metadata specific to a layer of a Docker image.'),
  ),
  v.metadata({ ref: 'Layer' }),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const DerivedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        baseResourceUrl: v.pipe(
          v.string(),
          v.description(
            'Output only. This contains the base image URL for the derived image occurrence.',
          ),
        ),
        distance: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Output only. The number of layers by which this image differs from the associated image basis.',
          ),
        ),
        fingerprint: v.pipe(
          FingerprintSchema,
          v.description('Required. The fingerprint of the derived image.'),
        ),
        layerInfo: v.pipe(
          v.array(LayerSchema),
          v.description(
            'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
          ),
        ),
      }),
    ),
    v.description(
      'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
    ),
  ),
  v.metadata({ ref: 'Derived' }),
)

export type Derived = v.InferOutput<typeof DerivedSchema>

export const GrafeasV1beta1ImageDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        derivedImage: v.pipe(
          DerivedSchema,
          v.description('Required. Immutable. The child image derived from the base image.'),
        ),
      }),
    ),
    v.description('Details of an image occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1ImageDetails' }),
)

export type GrafeasV1beta1ImageDetails = v.InferOutput<typeof GrafeasV1beta1ImageDetailsSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const DiscoveredSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisCompleted: AnalysisCompletedSchema,
        analysisError: v.pipe(
          v.array(StatusSchema),
          v.description(
            'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
          ),
        ),
        analysisStatus: v.pipe(
          v.picklist([
            'ANALYSIS_STATUS_UNSPECIFIED',
            'PENDING',
            'SCANNING',
            'FINISHED_SUCCESS',
            'COMPLETE',
            'FINISHED_FAILED',
            'FINISHED_UNSUPPORTED',
          ]),
          v.description('The status of discovery for the resource.'),
        ),
        analysisStatusError: v.pipe(
          StatusSchema,
          v.description(
            'When an error is encountered this will contain a LocalizedMessage under details to show to the user. The LocalizedMessage is output only and populated by the API.',
          ),
        ),
        continuousAnalysis: v.pipe(
          v.picklist(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE']),
          v.description('Whether the resource is continuously analyzed.'),
        ),
        lastAnalysisTime: v.pipe(
          v.string(),
          v.description(
            'The last time continuous analysis was done for this resource. Deprecated, do not use.',
          ),
        ),
      }),
    ),
    v.description('Provides information about the analysis status of a discovered resource.'),
  ),
  v.metadata({ ref: 'Discovered' }),
)

export type Discovered = v.InferOutput<typeof DiscoveredSchema>

export const GrafeasV1beta1DiscoveryDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discovered: v.pipe(
          DiscoveredSchema,
          v.description('Required. Analysis status for the discovered resource.'),
        ),
      }),
    ),
    v.description('Details of a discovery occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1DiscoveryDetails' }),
)

export type GrafeasV1beta1DiscoveryDetails = v.InferOutput<
  typeof GrafeasV1beta1DiscoveryDetailsSchema
>

export const EnvelopeSignatureSchema = v.pipe(
  v.partial(v.object({ keyid: v.string(), sig: v.string() })),
  v.metadata({ ref: 'EnvelopeSignature' }),
)

export type EnvelopeSignature = v.InferOutput<typeof EnvelopeSignatureSchema>

export const EnvelopeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.string(),
        payloadType: v.string(),
        signatures: v.array(EnvelopeSignatureSchema),
      }),
    ),
    v.description(
      'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
    ),
  ),
  v.metadata({ ref: 'Envelope' }),
)

export type Envelope = v.InferOutput<typeof EnvelopeSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description('The path from which we gathered that this package/version is installed.'),
        ),
        version: v.pipe(
          VersionSchema,
          v.description('Deprecated. The version installed at this location.'),
        ),
      }),
    ),
    v.description(
      "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
    ),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const InstallationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        architecture: v.pipe(
          v.picklist(['ARCHITECTURE_UNSPECIFIED', 'X86', 'X64']),
          v.description(
            'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
          ),
          v.metadata({ readOnly: true }),
        ),
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
          ),
          v.metadata({ readOnly: true }),
        ),
        license: v.pipe(
          LicenseSchema,
          v.description('Licenses that have been declared by the authors of the package.'),
        ),
        location: v.pipe(
          v.array(LocationSchema),
          v.description(
            'All of the places within the filesystem versions of this package have been found.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Required. Output only. The name of the installed package.'),
          v.metadata({ readOnly: true }),
        ),
        packageType: v.pipe(
          v.string(),
          v.description(
            'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
          ),
          v.metadata({ readOnly: true }),
        ),
        version: v.pipe(
          VersionSchema,
          v.description('Output only. The version of the package.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'This represents how a particular software package may be installed on a system.',
    ),
  ),
  v.metadata({ ref: 'Installation' }),
)

export type Installation = v.InferOutput<typeof InstallationSchema>

export const GrafeasV1beta1PackageDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        installation: v.pipe(
          InstallationSchema,
          v.description('Required. Where the package was installed.'),
        ),
      }),
    ),
    v.description('Details of a package occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1PackageDetails' }),
)

export type GrafeasV1beta1PackageDetails = v.InferOutput<typeof GrafeasV1beta1PackageDetailsSchema>

export const GrafeasV1beta1IntotoSignatureSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ keyid: v.string(), sig: v.string() })),
    v.description('A signature object consists of the KeyID used and the signature itself.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1IntotoSignature' }),
)

export type GrafeasV1beta1IntotoSignature = v.InferOutput<
  typeof GrafeasV1beta1IntotoSignatureSchema
>

export const ByProductsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ customValues: v.record(v.string(), v.string()) })),
    v.description(
      'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
    ),
  ),
  v.metadata({ ref: 'ByProducts' }),
)

export type ByProducts = v.InferOutput<typeof ByProductsSchema>

export const EnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ customValues: v.record(v.string(), v.string()) })),
    v.description(
      'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
    ),
  ),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const GrafeasV1beta1IntotoArtifactSchema = v.pipe(
  v.partial(v.object({ hashes: ArtifactHashesSchema, resourceUri: v.string() })),
  v.metadata({ ref: 'GrafeasV1beta1IntotoArtifact' }),
)

export type GrafeasV1beta1IntotoArtifact = v.InferOutput<typeof GrafeasV1beta1IntotoArtifactSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        byproducts: v.pipe(
          ByProductsSchema,
          v.description(
            'ByProducts are data generated as part of a software supply chain step, but are not the actual result of the step.',
          ),
        ),
        command: v.pipe(
          v.array(v.string()),
          v.description(
            'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
          ),
        ),
        environment: v.pipe(
          EnvironmentSchema,
          v.description(
            'This is a field that can be used to capture information about the environment. It is suggested for this field to contain information that details environment variables, filesystem information, and the present working directory. The recommended structure of this field is: "environment": { "custom_values": { "variables": "", "filesystem": "", "workdir": "", "": "..." } }',
          ),
        ),
        materials: v.pipe(
          v.array(GrafeasV1beta1IntotoArtifactSchema),
          v.description(
            'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
          ),
        ),
        products: v.pipe(
          v.array(GrafeasV1beta1IntotoArtifactSchema),
          v.description(
            'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
          ),
        ),
      }),
    ),
    v.description('This corresponds to an in-toto link.'),
  ),
  v.metadata({ ref: 'Link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const GrafeasV1beta1IntotoDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ signatures: v.array(GrafeasV1beta1IntotoSignatureSchema), signed: LinkSchema }),
    ),
    v.description(
      'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
    ),
  ),
  v.metadata({ ref: 'GrafeasV1beta1IntotoDetails' }),
)

export type GrafeasV1beta1IntotoDetails = v.InferOutput<typeof GrafeasV1beta1IntotoDetailsSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contentHash: v.pipe(
          HashSchema,
          v.description(
            'Deprecated, do not use. Use uri instead. The hash of the resource content. For example, the Docker digest.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
          ),
        ),
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
          ),
        ),
      }),
    ),
    v.description('An entity that can have metadata. For example, a Docker image.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const DocumentOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description(
            'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
          ),
        ),
        creatorComment: v.pipe(
          v.string(),
          v.description(
            'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
          ),
        ),
        creators: v.pipe(
          v.array(v.string()),
          v.description(
            "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
          ),
        ),
        documentComment: v.pipe(
          v.string(),
          v.description(
            'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
          ),
        ),
        externalDocumentRefs: v.pipe(
          v.array(v.string()),
          v.description(
            'Identify any external SPDX documents referenced within this SPDX document',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
          ),
        ),
        licenseListVersion: v.pipe(
          v.string(),
          v.description(
            'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
          ),
        ),
        namespace: v.pipe(
          v.string(),
          v.description(
            'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('Identify name of this document as designated by creator'),
        ),
      }),
    ),
    v.description(
      'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
    ),
  ),
  v.metadata({ ref: 'DocumentOccurrence' }),
)

export type DocumentOccurrence = v.InferOutput<typeof DocumentOccurrenceSchema>

export const SbomReferenceIntotoPredicateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digest: v.pipe(
          v.record(v.string(), v.string()),
          v.description('A map of algorithm to digest of the contents of the SBOM.'),
        ),
        location: v.pipe(v.string(), v.description('The location of the SBOM.')),
        mimeType: v.pipe(v.string(), v.description('The mime type of the SBOM.')),
        referrerId: v.pipe(
          v.string(),
          v.description('The person or system referring this predicate to the consumer.'),
        ),
      }),
    ),
    v.description('A predicate which describes the SBOM being referenced.'),
  ),
  v.metadata({ ref: 'SbomReferenceIntotoPredicate' }),
)

export type SbomReferenceIntotoPredicate = v.InferOutput<typeof SbomReferenceIntotoPredicateSchema>

export const SubjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digest: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Identifier to distinguish this artifact from others within the subject.'),
        ),
      }),
    ),
    v.description(
      'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
    ),
  ),
  v.metadata({ ref: 'Subject' }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const SbomReferenceIntotoPayloadSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _type: v.pipe(v.string(), v.description('Identifier for the schema of the Statement.')),
        predicate: v.pipe(
          SbomReferenceIntotoPredicateSchema,
          v.description(
            'Additional parameters of the Predicate. Includes the actual data about the SBOM.',
          ),
        ),
        predicateType: v.pipe(
          v.string(),
          v.description('URI identifying the type of the Predicate.'),
        ),
        subject: v.pipe(
          v.array(SubjectSchema),
          v.description(
            'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
          ),
        ),
      }),
    ),
    v.description(
      'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
    ),
  ),
  v.metadata({ ref: 'SbomReferenceIntotoPayload' }),
)

export type SbomReferenceIntotoPayload = v.InferOutput<typeof SbomReferenceIntotoPayloadSchema>

export const SBOMReferenceOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payload: v.pipe(
          SbomReferenceIntotoPayloadSchema,
          v.description('The actual payload that contains the SBOM reference data.'),
        ),
        payloadType: v.pipe(
          v.string(),
          v.description(
            "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
          ),
        ),
        signatures: v.pipe(
          v.array(EnvelopeSignatureSchema),
          v.description('The signatures over the payload.'),
        ),
      }),
    ),
    v.description(
      'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
    ),
  ),
  v.metadata({ ref: 'SBOMReferenceOccurrence' }),
)

export type SBOMReferenceOccurrence = v.InferOutput<typeof SBOMReferenceOccurrenceSchema>

export const FileOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributions: v.pipe(
          v.array(v.string()),
          v.description(
            'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
          ),
        ),
        comment: v.pipe(
          v.string(),
          v.description(
            'This field provides a place for the SPDX file creator to record any general comments about the file',
          ),
        ),
        contributors: v.pipe(
          v.array(v.string()),
          v.description(
            'This field provides a place for the SPDX file creator to record file contributors',
          ),
        ),
        copyright: v.pipe(
          v.string(),
          v.description('Identify the copyright holder of the file, as well as any dates present'),
        ),
        filesLicenseInfo: v.pipe(
          v.array(v.string()),
          v.description(
            'This field contains the license information actually found in the file, if any',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Uniquely identify any element in an SPDX document which may be referenced by other elements',
          ),
        ),
        licenseConcluded: v.pipe(
          LicenseSchema,
          v.description(
            'This field contains the license the SPDX file creator has concluded as governing the file or alternative values if the governing license cannot be determined',
          ),
        ),
        notice: v.pipe(
          v.string(),
          v.description(
            'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
          ),
        ),
      }),
    ),
    v.description(
      'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
    ),
  ),
  v.metadata({ ref: 'FileOccurrence' }),
)

export type FileOccurrence = v.InferOutput<typeof FileOccurrenceSchema>

export const PackageInfoOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comment: v.pipe(
          v.string(),
          v.description(
            'A place for the SPDX file creator to record any general comments about the package being described',
          ),
        ),
        filename: v.pipe(
          v.string(),
          v.description(
            'Provide the actual file name of the package, or path of the directory being treated as a package',
          ),
        ),
        homePage: v.pipe(
          v.string(),
          v.description(
            "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Uniquely identify any element in an SPDX document which may be referenced by other elements',
          ),
        ),
        licenseConcluded: v.pipe(
          LicenseSchema,
          v.description(
            'package or alternative values, if the governing license cannot be determined',
          ),
        ),
        packageType: v.pipe(
          v.string(),
          v.description('Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.'),
          v.metadata({ readOnly: true }),
        ),
        sourceInfo: v.pipe(
          v.string(),
          v.description(
            'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
          ),
        ),
        summaryDescription: v.pipe(
          v.string(),
          v.description('Output only. A short description of the package'),
          v.metadata({ readOnly: true }),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Output only. Identify the full name of the package as given by the Package Originator',
          ),
          v.metadata({ readOnly: true }),
        ),
        version: v.pipe(
          v.string(),
          v.description('Output only. Identify the version of the package'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
    ),
  ),
  v.metadata({ ref: 'PackageInfoOccurrence' }),
)

export type PackageInfoOccurrence = v.InferOutput<typeof PackageInfoOccurrenceSchema>

export const RelationshipOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comment: v.pipe(
          v.string(),
          v.description(
            'A place for the SPDX file creator to record any general comments about the relationship',
          ),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
          ),
        ),
        target: v.pipe(
          v.string(),
          v.description(
            'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. The type of relationship between the source and target SPDX elements',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
    ),
  ),
  v.metadata({ ref: 'RelationshipOccurrence' }),
)

export type RelationshipOccurrence = v.InferOutput<typeof RelationshipOccurrenceSchema>

export const PackageIssueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affectedLocation: v.pipe(
          VulnerabilityLocationSchema,
          v.description('Required. The location of the vulnerability.'),
        ),
        effectiveSeverity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description(
            'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
          ),
          v.metadata({ readOnly: true }),
        ),
        fixedLocation: v.pipe(
          VulnerabilityLocationSchema,
          v.description('The location of the available fix for vulnerability.'),
        ),
        packageType: v.pipe(v.string(), v.description('The type of package (e.g. OS, MAVEN, GO).')),
        severityName: v.pipe(
          v.string(),
          v.description(
            'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
          ),
        ),
      }),
    ),
    v.description(
      'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
    ),
  ),
  v.metadata({ ref: 'PackageIssue' }),
)

export type PackageIssue = v.InferOutput<typeof PackageIssueSchema>

export const VexAssessmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cve: v.pipe(
          v.string(),
          v.description(
            'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
          ),
        ),
        impacts: v.pipe(
          v.array(v.string()),
          v.description(
            'Contains information about the impact of this vulnerability, this will change with time.',
          ),
        ),
        justification: v.pipe(
          JustificationSchema,
          v.description(
            'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
          ),
        ),
        noteName: v.pipe(
          v.string(),
          v.description(
            'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
          ),
        ),
        relatedUris: v.pipe(
          v.array(RelatedUrlSchema),
          v.description(
            'Holds a list of references associated with this vulnerability item and assessment.',
          ),
        ),
        remediations: v.pipe(
          v.array(RemediationSchema),
          v.description(
            'Specifies details on how to handle (and presumably, fix) a vulnerability.',
          ),
        ),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'AFFECTED',
            'NOT_AFFECTED',
            'FIXED',
            'UNDER_INVESTIGATION',
          ]),
          v.description('Provides the state of this Vulnerability assessment.'),
        ),
      }),
    ),
    v.description(
      'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
    ),
  ),
  v.metadata({ ref: 'VexAssessment' }),
)

export type VexAssessment = v.InferOutput<typeof VexAssessmentSchema>

export const GrafeasV1beta1VulnerabilityDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cvssScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
          ),
        ),
        cvssV2: v.pipe(CVSSSchema, v.description('The cvss v2 score for the vulnerability.')),
        cvssV3: v.pipe(CVSSSchema, v.description('The cvss v3 score for the vulnerability.')),
        cvssVersion: v.pipe(
          v.picklist(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']),
          v.description('Output only. CVSS version used to populate cvss_score and severity.'),
        ),
        effectiveSeverity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description(
            'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
          ),
        ),
        longDescription: v.pipe(
          v.string(),
          v.description('Output only. A detailed description of this vulnerability.'),
        ),
        packageIssue: v.pipe(
          v.array(PackageIssueSchema),
          v.description(
            'Required. The set of affected locations and their fixes (if available) within the associated resource.',
          ),
        ),
        relatedUrls: v.pipe(
          v.array(RelatedUrlSchema),
          v.description('Output only. URLs related to this vulnerability.'),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description('Output only. The note provider assigned Severity of the vulnerability.'),
        ),
        shortDescription: v.pipe(
          v.string(),
          v.description('Output only. A one sentence description of this vulnerability.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of package; whether native or non native(ruby gems, node.js packages etc)',
          ),
        ),
        vexAssessment: VexAssessmentSchema,
      }),
    ),
    v.description('Details of a vulnerability Occurrence.'),
  ),
  v.metadata({ ref: 'GrafeasV1beta1VulnerabilityDetails' }),
)

export type GrafeasV1beta1VulnerabilityDetails = v.InferOutput<
  typeof GrafeasV1beta1VulnerabilityDetailsSchema
>

export const OccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attestation: v.pipe(
          DetailsSchema,
          v.description('Describes an attestation of an artifact.'),
        ),
        build: v.pipe(
          GrafeasV1beta1BuildDetailsSchema,
          v.description('Describes a verifiable build.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time this occurrence was created.'),
        ),
        deployment: v.pipe(
          GrafeasV1beta1DeploymentDetailsSchema,
          v.description('Describes the deployment of an artifact on a runtime.'),
        ),
        derivedImage: v.pipe(
          GrafeasV1beta1ImageDetailsSchema,
          v.description(
            'Describes how this resource derives from the basis in the associated note.',
          ),
        ),
        discovered: v.pipe(
          GrafeasV1beta1DiscoveryDetailsSchema,
          v.description('Describes when a resource was discovered.'),
        ),
        envelope: v.pipe(
          EnvelopeSchema,
          v.description('https://github.com/secure-systems-lab/dsse'),
        ),
        installation: v.pipe(
          GrafeasV1beta1PackageDetailsSchema,
          v.description('Describes the installation of a package on the linked resource.'),
        ),
        intoto: v.pipe(
          GrafeasV1beta1IntotoDetailsSchema,
          v.description('Describes a specific in-toto link.'),
        ),
        kind: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
          ),
        ),
        noteName: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
          ),
        ),
        remediation: v.pipe(
          v.string(),
          v.description('A description of actions that can be taken to remedy the note.'),
        ),
        resource: v.pipe(
          ResourceSchema,
          v.description('Required. Immutable. The resource for which the occurrence applies.'),
        ),
        sbom: v.pipe(
          DocumentOccurrenceSchema,
          v.description('Describes a specific software bill of materials document.'),
        ),
        sbomReference: v.pipe(
          SBOMReferenceOccurrenceSchema,
          v.description('Describes a specific SBOM reference occurrences.'),
        ),
        spdxFile: v.pipe(FileOccurrenceSchema, v.description('Describes a specific SPDX File.')),
        spdxPackage: v.pipe(
          PackageInfoOccurrenceSchema,
          v.description('Describes a specific SPDX Package.'),
        ),
        spdxRelationship: v.pipe(
          RelationshipOccurrenceSchema,
          v.description('Describes a specific SPDX Relationship.'),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time this occurrence was last updated.'),
        ),
        vulnerability: v.pipe(
          GrafeasV1beta1VulnerabilityDetailsSchema,
          v.description('Describes a security vulnerability.'),
        ),
      }),
    ),
    v.description('An instance of an analysis type that has been found on a resource.'),
  ),
  v.metadata({ ref: 'Occurrence' }),
)

export type Occurrence = v.InferOutput<typeof OccurrenceSchema>

export const BatchCreateOccurrencesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        occurrences: v.pipe(
          v.array(OccurrenceSchema),
          v.description('Required. The occurrences to create. Max allowed length is 1000.'),
        ),
      }),
    ),
    v.description('Request to create occurrences in batch.'),
  ),
  v.metadata({ ref: 'BatchCreateOccurrencesRequest' }),
)

export type BatchCreateOccurrencesRequest = v.InferOutput<
  typeof BatchCreateOccurrencesRequestSchema
>

export const BatchCreateOccurrencesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        occurrences: v.pipe(
          v.array(OccurrenceSchema),
          v.description('The occurrences that were created.'),
        ),
      }),
    ),
    v.description('Response for creating occurrences in batch.'),
  ),
  v.metadata({ ref: 'BatchCreateOccurrencesResponse' }),
)

export type BatchCreateOccurrencesResponse = v.InferOutput<
  typeof BatchCreateOccurrencesResponseSchema
>

export const ExprSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
          ),
        ),
        expression: v.pipe(
          v.string(),
          v.description(
            'Textual representation of an expression in Common Expression Language syntax.',
          ),
        ),
        location: v.pipe(
          v.string(),
          v.description(
            'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
    ),
  ),
  v.metadata({ ref: 'Expr' }),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition: v.pipe(
          ExprSchema,
          v.description(
            'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
          ),
        ),
        members: v.pipe(
          v.array(v.string()),
          v.description(
            'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
          ),
        ),
        role: v.pipe(
          v.string(),
          v.description(
            'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
          ),
        ),
      }),
    ),
    v.description('Associates `members`, or principals, with a `role`.'),
  ),
  v.metadata({ ref: 'Binding' }),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const TimeSpanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('End of time span.')),
        startTime: v.pipe(v.string(), v.description('Start of time span.')),
      }),
    ),
    v.description('Start and end times for a build execution phase. Next ID: 3'),
  ),
  v.metadata({ ref: 'TimeSpan' }),
)

export type TimeSpan = v.InferOutput<typeof TimeSpanSchema>

export const VolumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
          ),
        ),
      }),
    ),
    v.description(
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
    ),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const BuildStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowExitCodes: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
          ),
        ),
        allowFailure: v.pipe(
          v.boolean(),
          v.description(
            'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
          ),
        ),
        args: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
          ),
        ),
        dir: v.pipe(
          v.string(),
          v.description(
            "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
          ),
        ),
        entrypoint: v.pipe(
          v.string(),
          v.description(
            "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
          ),
        ),
        exitCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Return code from running the step.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
          ),
        ),
        pullTiming: v.pipe(
          TimeSpanSchema,
          v.description(
            "Output only. Stores timing information for pulling this build step's builder image only.",
          ),
        ),
        script: v.pipe(
          v.string(),
          v.description(
            'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
          ),
        ),
        secretEnv: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
          ),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          ),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
          ),
        ),
        timing: v.pipe(
          TimeSpanSchema,
          v.description('Output only. Stores timing information for executing this build step.'),
        ),
        volumes: v.pipe(
          v.array(VolumeSchema),
          v.description(
            'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
          ),
        ),
        waitFor: v.pipe(
          v.array(v.string()),
          v.description(
            'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
          ),
        ),
      }),
    ),
    v.description('A step in the build pipeline. Next ID: 20'),
  ),
  v.metadata({ ref: 'BuildStep' }),
)

export type BuildStep = v.InferOutput<typeof BuildStepSchema>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRequired: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
          ),
        ),
      }),
    ),
    v.description('ApprovalConfig describes configuration for manual approval of a build.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalTime: v.pipe(
          v.string(),
          v.description('Output only. The time when the approval decision was made.'),
          v.metadata({ readOnly: true }),
        ),
        approverAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
          ),
          v.metadata({ readOnly: true }),
        ),
        comment: v.pipe(
          v.string(),
          v.description('Optional. An optional comment for this manual approval result.'),
        ),
        decision: v.pipe(
          v.picklist(['DECISION_UNSPECIFIED', 'APPROVED', 'REJECTED']),
          v.description('Required. The decision of this manual approval.'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
          ),
        ),
      }),
    ),
    v.description(
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        artifactId: v.pipe(
          v.string(),
          v.description(
            'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
        groupId: v.pipe(
          v.string(),
          v.description(
            'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
          ),
        ),
        repository: v.pipe(
          v.string(),
          v.description(
            'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'Maven `version` value used when uploading the artifact to Artifact Registry.',
          ),
        ),
      }),
    ),
    v.description(
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packagePath: v.pipe(
          v.string(),
          v.description('Path to the package.json. e.g. workspace/path/to/package'),
        ),
        repository: v.pipe(
          v.string(),
          v.description(
            'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
          ),
        ),
      }),
    ),
    v.description(
      'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('End of time span.')),
        startTime: v.pipe(v.string(), v.description('Start of time span.')),
      }),
    ),
    v.description('Start and end times for a build execution phase.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location: v.pipe(
          v.string(),
          v.description(
            'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
          ),
        ),
        paths: v.pipe(
          v.array(v.string()),
          v.description("Path globs used to match files in the build's workspace."),
        ),
        timing: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description('Output only. Stores timing information for pushing all artifact objects.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paths: v.pipe(
          v.array(v.string()),
          v.description(
            "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
          ),
        ),
        repository: v.pipe(
          v.string(),
          v.description(
            'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
          ),
        ),
      }),
    ),
    v.description(
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        images: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        mavenArtifacts: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema),
          v.description(
            "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        npmPackages: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema),
          v.description(
            "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        objects: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema,
          v.description(
            "A list of objects to be uploaded to Cloud Storage upon successful completion of all build steps. Files in the workspace matching specified paths globs will be uploaded to the specified Cloud Storage location using the builder service account's credentials. The location and generation of the uploaded objects will be stored in the Build resource's results field. If any objects fail to be pushed, the build is marked FAILURE.",
          ),
        ),
        pythonPackages: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema),
          v.description(
            'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
          ),
        ),
      }),
    ),
    v.description(
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        config: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema,
          v.description('Output only. Configuration for manual approval of this build.'),
          v.metadata({ readOnly: true }),
        ),
        result: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema,
          v.description('Output only. Result of manual approval for this Build.'),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']),
          v.description("Output only. The state of this build's approval."),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description("BuildApproval describes a build's approval configuration, state, and result."),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        envMap: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
          ),
        ),
        kmsKeyName: v.pipe(
          v.string(),
          v.description(
            'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
          ),
        ),
      }),
    ),
    v.description(
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        env: v.pipe(
          v.string(),
          v.description(
            "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
          ),
        ),
        versionName: v.pipe(
          v.string(),
          v.description(
            'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
          ),
        ),
      }),
    ),
    v.description('Pairs a secret environment variable with a SecretVersion in Secret Manager.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inline: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema),
          v.description(
            'Secrets encrypted with KMS key and the associated secret environment variable.',
          ),
        ),
        secretManager: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema),
          v.description('Secrets in Secret Manager and associated secret environment variable.'),
        ),
      }),
    ),
    v.description('Secrets and secret environment variables.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('Explains the failure issue in more detail using hard-coded text.'),
        ),
        type: v.pipe(
          v.picklist([
            'FAILURE_TYPE_UNSPECIFIED',
            'PUSH_FAILED',
            'PUSH_IMAGE_NOT_FOUND',
            'PUSH_NOT_AUTHORIZED',
            'LOGGING_FAILURE',
            'USER_BUILD_STEP',
            'FETCH_SOURCE_FAILED',
          ]),
          v.description('The name of the failure.'),
        ),
      }),
    ),
    v.description('A fatal problem encountered during the execution of the build.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
          ),
        ),
      }),
    ),
    v.description(
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
          ),
        ),
        path: v.pipe(
          v.string(),
          v.description(
            'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
          ),
        ),
      }),
    ),
    v.description(
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Volume' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Volume = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultLogsBucketBehavior: v.pipe(
          v.picklist(['DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED', 'REGIONAL_USER_OWNED_BUCKET']),
          v.description('Optional. Option to specify how default logs buckets are setup.'),
        ),
        diskSizeGb: v.pipe(
          v.string(),
          v.description(
            'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
          ),
        ),
        dynamicSubstitutions: v.pipe(
          v.boolean(),
          v.description(
            'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
          ),
        ),
        logStreamingOption: v.pipe(
          v.picklist(['STREAM_DEFAULT', 'STREAM_ON', 'STREAM_OFF']),
          v.description('Option to define build log streaming behavior to Google Cloud Storage.'),
        ),
        logging: v.pipe(
          v.picklist([
            'LOGGING_UNSPECIFIED',
            'LEGACY',
            'GCS_ONLY',
            'STACKDRIVER_ONLY',
            'CLOUD_LOGGING_ONLY',
            'NONE',
          ]),
          v.description(
            'Option to specify the logging mode, which determines if and where build logs are stored.',
          ),
        ),
        machineType: v.pipe(
          v.picklist([
            'UNSPECIFIED',
            'N1_HIGHCPU_8',
            'N1_HIGHCPU_32',
            'E2_HIGHCPU_8',
            'E2_HIGHCPU_32',
          ]),
          v.description('Compute Engine machine type on which to run the build.'),
        ),
        pool: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema,
          v.description(
            'Optional. Specification for execution on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
          ),
        ),
        requestedVerifyOption: v.pipe(
          v.picklist(['NOT_VERIFIED', 'VERIFIED']),
          v.description('Requested verifiability options.'),
        ),
        secretEnv: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
          ),
        ),
        sourceProvenanceHash: v.pipe(
          v.array(v.picklist(['NONE', 'SHA256', 'MD5', 'SHA512'])),
          v.description('Requested hash for SourceProvenance.'),
        ),
        substitutionOption: v.pipe(
          v.picklist(['MUST_MATCH', 'ALLOW_LOOSE']),
          v.description(
            'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
          ),
        ),
        volumes: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema),
          v.description(
            'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
          ),
        ),
        workerPool: v.pipe(
          v.string(),
          v.description('This field deprecated; please use `pool.name` instead.'),
        ),
      }),
    ),
    v.description('Optional arguments to enable specific features of builds.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digest: v.pipe(v.string(), v.description('Docker Registry 2.0 digest.')),
        name: v.pipe(
          v.string(),
          v.description(
            'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
          ),
        ),
        pushTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description('Output only. Stores timing information for pushing the specified image.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('An image built by the pipeline.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['NONE', 'SHA256', 'MD5', 'SHA512']),
          v.description('The type of hash that was performed.'),
        ),
        value: v.pipe(v.string(), v.description('The hash value.')),
      }),
    ),
    v.description('Container message for hash values.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Hash' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Hash = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHash: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema),
          v.description('Collection of file hashes.'),
        ),
      }),
    ),
    v.description(
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema,
          v.description('Hash types and values of the Maven Artifact.'),
        ),
        pushTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description(
            'Output only. Stores timing information for pushing the specified artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(v.string(), v.description('URI of the uploaded artifact.')),
      }),
    ),
    v.description('A Maven artifact uploaded using the MavenArtifact directive.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema,
          v.description('Hash types and values of the npm package.'),
        ),
        pushTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description(
            'Output only. Stores timing information for pushing the specified artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(v.string(), v.description('URI of the uploaded npm package.')),
      }),
    ),
    v.description('An npm package uploaded to Artifact Registry using the NpmPackage directive.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema,
          v.description('Hash types and values of the Python Artifact.'),
        ),
        pushTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description(
            'Output only. Stores timing information for pushing the specified artifact.',
          ),
          v.metadata({ readOnly: true }),
        ),
        uri: v.pipe(v.string(), v.description('URI of the uploaded artifact.')),
      }),
    ),
    v.description('Artifact uploaded using the PythonPackage directive.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        artifactManifest: v.pipe(
          v.string(),
          v.description(
            'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
          ),
        ),
        artifactTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description('Time to push all non-container artifacts to Cloud Storage.'),
        ),
        buildStepImages: v.pipe(
          v.array(v.string()),
          v.description(
            'List of build step digests, in the order corresponding to build step indices.',
          ),
        ),
        buildStepOutputs: v.pipe(
          v.array(v.string()),
          v.description(
            'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
          ),
        ),
        images: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema),
          v.description('Container images that were built as a part of the build.'),
        ),
        mavenArtifacts: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema),
          v.description('Maven artifacts uploaded to Artifact Registry at the end of the build.'),
        ),
        npmPackages: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema),
          v.description('Npm packages uploaded to Artifact Registry at the end of the build.'),
        ),
        numArtifacts: v.pipe(
          v.string(),
          v.description(
            'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
          ),
        ),
        pythonPackages: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema),
          v.description('Python artifacts uploaded to Artifact Registry at the end of the build.'),
        ),
      }),
    ),
    v.description('Artifacts created by the build pipeline.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Results' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Results = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kmsKeyName: v.pipe(
          v.string(),
          v.description('Cloud KMS key name to use to decrypt these envs.'),
        ),
        secretEnv: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
          ),
        ),
      }),
    ),
    v.description(
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Secret' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secret = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dir: v.pipe(
          v.string(),
          v.description(
            "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
          ),
        ),
        revision: v.pipe(
          v.string(),
          v.description(
            'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
          ),
        ),
      }),
    ),
    v.description('Location of the source in any accessible Git repository.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branchName: v.pipe(
          v.string(),
          v.description(
            'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
          ),
        ),
        commitSha: v.pipe(v.string(), v.description('Explicit commit SHA to build.')),
        dir: v.pipe(
          v.string(),
          v.description(
            "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
          ),
        ),
        invertRegex: v.pipe(
          v.boolean(),
          v.description(
            'Only trigger a build if the revision regex does NOT match the revision regex.',
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description(
            'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
          ),
        ),
        repoName: v.pipe(v.string(), v.description('Name of the Cloud Source Repository.')),
        substitutions: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
          ),
        ),
        tagName: v.pipe(
          v.string(),
          v.description(
            'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
          ),
        ),
      }),
    ),
    v.description('Location of the source in a Google Cloud Source Repository.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
          ),
        ),
        generation: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
          ),
        ),
        object: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
          ),
        ),
      }),
    ),
    v.description('Location of the source in an archive file in Google Cloud Storage.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
          ),
        ),
        generation: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
          ),
        ),
        object: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
          ),
        ),
      }),
    ),
    v.description(
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        gitSource: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema,
          v.description('If provided, get the source from this Git repository.'),
        ),
        repoSource: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema,
          v.description(
            'If provided, get the source from this location in a Cloud Source Repository.',
          ),
        ),
        storageSource: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema,
          v.description('If provided, get the source from this location in Google Cloud Storage.'),
        ),
        storageSourceManifest: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
          v.description(
            'If provided, get the source from this manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
          ),
        ),
      }),
    ),
    v.description('Location of the source in a supported storage service.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Source' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Source = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileHashes: v.pipe(
          v.record(v.string(), ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
          v.description(
            'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
          ),
          v.metadata({ readOnly: true }),
        ),
        resolvedRepoSource: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema,
          v.description(
            "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
          ),
        ),
        resolvedStorageSource: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema,
          v.description(
            "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
          ),
        ),
        resolvedStorageSourceManifest: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
          v.description(
            "A copy of the build's `source.storage_source_manifest`, if exists, with any revisions resolved. This feature is in Preview.",
          ),
        ),
      }),
    ),
    v.description(
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowExitCodes: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description(
            'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
          ),
        ),
        allowFailure: v.pipe(
          v.boolean(),
          v.description(
            'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
          ),
        ),
        args: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
          ),
        ),
        dir: v.pipe(
          v.string(),
          v.description(
            "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
          ),
        ),
        entrypoint: v.pipe(
          v.string(),
          v.description(
            "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
          ),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
          ),
        ),
        exitCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Output only. Return code from running the step.'),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
          ),
        ),
        pullTiming: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description(
            "Output only. Stores timing information for pulling this build step's builder image only.",
          ),
          v.metadata({ readOnly: true }),
        ),
        script: v.pipe(
          v.string(),
          v.description(
            'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
          ),
        ),
        secretEnv: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
          ),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          ),
          v.metadata({ readOnly: true }),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
          ),
        ),
        timing: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema,
          v.description('Output only. Stores timing information for executing this build step.'),
          v.metadata({ readOnly: true }),
        ),
        volumes: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema),
          v.description(
            'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
          ),
        ),
        waitFor: v.pipe(
          v.array(v.string()),
          v.description(
            'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
          ),
        ),
      }),
    ),
    v.description('A step in the build pipeline.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        priority: v.pipe(
          v.picklist(['PRIORITY_UNSPECIFIED', 'INFO', 'WARNING', 'ALERT']),
          v.description('The priority for this warning.'),
        ),
        text: v.pipe(v.string(), v.description('Explanation of the warning generated.')),
      }),
    ),
    v.description('A non-fatal problem encountered during the execution of the build.'),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approval: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema,
          v.description(
            "Output only. Describes this build's approval configuration, status, and result.",
          ),
          v.metadata({ readOnly: true }),
        ),
        artifacts: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema,
          v.description(
            'Artifacts produced by the build that should be uploaded upon successful completion of all build steps.',
          ),
        ),
        availableSecrets: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema,
          v.description('Secrets and secret environment variables.'),
        ),
        buildTriggerId: v.pipe(
          v.string(),
          v.description(
            'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
          ),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. Time at which the request to create the build was received.'),
          v.metadata({ readOnly: true }),
        ),
        failureInfo: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema,
          v.description('Output only. Contains information about the build when status=FAILURE.'),
          v.metadata({ readOnly: true }),
        ),
        finishTime: v.pipe(
          v.string(),
          v.description(
            "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Output only. Unique identifier of the build.'),
          v.metadata({ readOnly: true }),
        ),
        images: v.pipe(
          v.array(v.string()),
          v.description(
            "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
          ),
        ),
        logUrl: v.pipe(
          v.string(),
          v.description('Output only. URL to logs for this build in Google Cloud Console.'),
          v.metadata({ readOnly: true }),
        ),
        logsBucket: v.pipe(
          v.string(),
          v.description(
            'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
          ),
          v.metadata({ readOnly: true }),
        ),
        options: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema,
          v.description('Special options for this build.'),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('Output only. ID of the project.'),
          v.metadata({ readOnly: true }),
        ),
        queueTtl: v.pipe(
          v.string(),
          v.description(
            'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
          ),
        ),
        results: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema,
          v.description('Output only. Results of the build.'),
          v.metadata({ readOnly: true }),
        ),
        secrets: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema),
          v.description(
            'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
          ),
        ),
        serviceAccount: v.pipe(
          v.string(),
          v.description(
            'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
          ),
        ),
        source: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema,
          v.description('The location of the source files to build.'),
        ),
        sourceProvenance: v.pipe(
          ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema,
          v.description('Output only. A permanent fixed identifier for source.'),
          v.metadata({ readOnly: true }),
        ),
        startTime: v.pipe(
          v.string(),
          v.description('Output only. Time at which execution of the build was started.'),
          v.metadata({ readOnly: true }),
        ),
        status: v.pipe(
          v.picklist([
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
          ]),
          v.description('Output only. Status of the build.'),
          v.metadata({ readOnly: true }),
        ),
        statusDetail: v.pipe(
          v.string(),
          v.description('Output only. Customer-readable message about the current status.'),
          v.metadata({ readOnly: true }),
        ),
        steps: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema),
          v.description('Required. The operations to be performed on the workspace.'),
        ),
        substitutions: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Substitutions data for `Build` resource.'),
        ),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags for annotation of a `Build`. These are not docker tags.'),
        ),
        timeout: v.pipe(
          v.string(),
          v.description(
            'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
          ),
        ),
        timing: v.pipe(
          v.record(v.string(), ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
          v.description(
            'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
          ),
          v.metadata({ readOnly: true }),
        ),
        warnings: v.pipe(
          v.array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema),
          v.description(
            'Output only. Non-fatal problems encountered during the execution of the build.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
    ),
  ),
  v.metadata({ ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Build' }),
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Build = v.InferOutput<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema
>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FixableTotalByDigestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fixableCount: v.pipe(
          v.string(),
          v.description('The number of fixable vulnerabilities associated with this resource.'),
        ),
        resource: v.pipe(ResourceSchema, v.description('The affected resource.')),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description(
            'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
          ),
        ),
        totalCount: v.pipe(
          v.string(),
          v.description('The total number of vulnerabilities associated with this resource.'),
        ),
      }),
    ),
    v.description('Per resource and severity counts of fixable and total vulnerabilities.'),
  ),
  v.metadata({ ref: 'FixableTotalByDigest' }),
)

export type FixableTotalByDigest = v.InferOutput<typeof FixableTotalByDigestSchema>

export const GetPolicyOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requestedPolicyVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
          ),
        ),
      }),
    ),
    v.description('Encapsulates settings provided to GetIamPolicy.'),
  ),
  v.metadata({ ref: 'GetPolicyOptions' }),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        options: v.pipe(
          GetPolicyOptionsSchema,
          v.description(
            'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
          ),
        ),
      }),
    ),
    v.description('Request message for `GetIamPolicy` method.'),
  ),
  v.metadata({ ref: 'GetIamPolicyRequest' }),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time this operation was created.'),
        ),
        endTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time that this operation was marked completed or failed.',
          ),
        ),
      }),
    ),
    v.description(
      'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
    ),
  ),
  v.metadata({ ref: 'GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata' }),
)

export type GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata = v.InferOutput<
  typeof GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema
>

export const ListNoteOccurrencesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('Token to provide to skip to a particular spot in the list.'),
        ),
        occurrences: v.pipe(
          v.array(OccurrenceSchema),
          v.description('The occurrences attached to the specified note.'),
        ),
      }),
    ),
    v.description('Response for listing occurrences for a note.'),
  ),
  v.metadata({ ref: 'ListNoteOccurrencesResponse' }),
)

export type ListNoteOccurrencesResponse = v.InferOutput<typeof ListNoteOccurrencesResponseSchema>

export const ListNotesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
          ),
        ),
        notes: v.pipe(v.array(NoteSchema), v.description('The notes requested.')),
      }),
    ),
    v.description('Response for listing notes.'),
  ),
  v.metadata({ ref: 'ListNotesResponse' }),
)

export type ListNotesResponse = v.InferOutput<typeof ListNotesResponseSchema>

export const ListOccurrencesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
          ),
        ),
        occurrences: v.pipe(v.array(OccurrenceSchema), v.description('The occurrences requested.')),
      }),
    ),
    v.description('Response for listing occurrences.'),
  ),
  v.metadata({ ref: 'ListOccurrencesResponse' }),
)

export type ListOccurrencesResponse = v.InferOutput<typeof ListOccurrencesResponseSchema>

export const PolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bindings: v.pipe(
          v.array(BindingSchema),
          v.description(
            'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
          ),
        ),
        etag: v.pipe(
          v.string(),
          v.description(
            '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
          ),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
          ),
        ),
      }),
    ),
    v.description(
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
    ),
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        policy: v.pipe(
          PolicySchema,
          v.description(
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
          ),
        ),
      }),
    ),
    v.description('Request message for `SetIamPolicy` method.'),
  ),
  v.metadata({ ref: 'SetIamPolicyRequest' }),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        permissions: v.pipe(
          v.array(v.string()),
          v.description(
            'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          ),
        ),
      }),
    ),
    v.description('Request message for `TestIamPermissions` method.'),
  ),
  v.metadata({ ref: 'TestIamPermissionsRequest' }),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        permissions: v.pipe(
          v.array(v.string()),
          v.description(
            'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
          ),
        ),
      }),
    ),
    v.description('Response message for `TestIamPermissions` method.'),
  ),
  v.metadata({ ref: 'TestIamPermissionsResponse' }),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const VulnerabilityOccurrencesSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        counts: v.pipe(
          v.array(FixableTotalByDigestSchema),
          v.description(
            'A listing by resource of the number of fixable and total vulnerabilities.',
          ),
        ),
      }),
    ),
    v.description(
      'A summary of how many vulnerability occurrences there are per resource and severity type.',
    ),
  ),
  v.metadata({ ref: 'VulnerabilityOccurrencesSummary' }),
)

export type VulnerabilityOccurrencesSummary = v.InferOutput<
  typeof VulnerabilityOccurrencesSummarySchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
