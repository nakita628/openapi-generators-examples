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

export const AliasContextSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('KIND_UNSPECIFIED'),
          Type.Literal('FIXED'),
          Type.Literal('MOVABLE'),
          Type.Literal('OTHER'),
        ],
        { description: 'The alias kind.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'The alias name.' })),
  },
  { ref: 'AliasContext', description: 'An alias to a repo revision.' },
)

export type AliasContext = Static<typeof AliasContextSchema>

export const AnalysisCompletedSchema = Type.Object(
  { analysisType: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'AnalysisCompleted',
    description:
      'Indicates which analysis completed successfully. Multiple types of analysis can be performed on a single resource.',
  },
)

export type AnalysisCompleted = Static<typeof AnalysisCompletedSchema>

export const ArtifactSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.String({
        description:
          'Hash or checksum value of a binary, or Docker Registry 2.0 digest of a container.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Artifact ID, if any; for container images, this will be a URL by digest like `gcr.io/projectID/imagename@sha256:123456`.',
      }),
    ),
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Related artifact names. This may be the path to a binary or jar file, or in the case of a container build, the name used to push the container image to Google Container Registry, as presented to `docker push`. Note that a single Artifact ID can have multiple names, for example if two tags are applied to one image.',
      }),
    ),
  },
  { ref: 'Artifact', description: 'Artifact describes a build product.' },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactHashesSchema = Type.Object(
  { sha256: Type.Optional(Type.String()) },
  {
    ref: 'ArtifactHashes',
    description: 'Defines a hash object for use in Materials and Products.',
  },
)

export type ArtifactHashes = Static<typeof ArtifactHashesSchema>

export const ArtifactRuleSchema = Type.Object(
  { artifactRule: Type.Optional(Type.Array(Type.String())) },
  { ref: 'ArtifactRule', description: 'Defines an object to declare an in-toto artifact rule' },
)

export type ArtifactRule = Static<typeof ArtifactRuleSchema>

export const JustificationSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({ description: 'Additional details on why this justification was chosen.' }),
    ),
    justificationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('JUSTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('COMPONENT_NOT_PRESENT'),
          Type.Literal('VULNERABLE_CODE_NOT_PRESENT'),
          Type.Literal('VULNERABLE_CODE_NOT_IN_EXECUTE_PATH'),
          Type.Literal('VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY'),
          Type.Literal('INLINE_MITIGATIONS_ALREADY_EXIST'),
        ],
        { description: 'The justification type for this vulnerability.' },
      ),
    ),
  },
  {
    ref: 'Justification',
    description:
      'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
  },
)

export type Justification = Static<typeof JustificationSchema>

export const RelatedUrlSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'Label to describe usage of the URL.' })),
    url: Type.Optional(Type.String({ description: 'Specific URL associated with the resource.' })),
  },
  { ref: 'RelatedUrl', description: 'Metadata for any related URL information.' },
)

export type RelatedUrl = Static<typeof RelatedUrlSchema>

export const RemediationSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description: 'Contains a comprehensive human-readable discussion of the remediation.',
      }),
    ),
    remediationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('REMEDIATION_TYPE_UNSPECIFIED'),
          Type.Literal('MITIGATION'),
          Type.Literal('NO_FIX_PLANNED'),
          Type.Literal('NONE_AVAILABLE'),
          Type.Literal('VENDOR_FIX'),
          Type.Literal('WORKAROUND'),
        ],
        { description: 'The type of remediation that can be applied.' },
      ),
    ),
    remediationUri: Type.Optional(RelatedUrlSchema),
  },
  {
    ref: 'Remediation',
    description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
  },
)

export type Remediation = Static<typeof RemediationSchema>

export const AssessmentSchema = Type.Object(
  {
    cve: Type.Optional(
      Type.String({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      }),
    ),
    impacts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      }),
    ),
    justification: Type.Optional(JustificationSchema),
    longDescription: Type.Optional(
      Type.String({ description: 'A detailed description of this Vex.' }),
    ),
    relatedUris: Type.Optional(
      Type.Array(RelatedUrlSchema, {
        description:
          'Holds a list of references associated with this vulnerability item and assessment. These uris have additional information about the vulnerability and the assessment itself. E.g. Link to a document which details how this assessment concluded the state of this vulnerability.',
      }),
    ),
    remediations: Type.Optional(
      Type.Array(RemediationSchema, {
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      }),
    ),
    shortDescription: Type.Optional(
      Type.String({ description: 'A one sentence description of this Vex.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('AFFECTED'),
          Type.Literal('NOT_AFFECTED'),
          Type.Literal('FIXED'),
          Type.Literal('UNDER_INVESTIGATION'),
        ],
        { description: 'Provides the state of this Vulnerability assessment.' },
      ),
    ),
  },
  {
    ref: 'Assessment',
    description:
      'Assessment provides all information that is related to a single vulnerability for this product.',
  },
)

export type Assessment = Static<typeof AssessmentSchema>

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

export const GenericSignedAttestationSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.Union([Type.Literal('CONTENT_TYPE_UNSPECIFIED'), Type.Literal('SIMPLE_SIGNING_JSON')], {
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
      }),
    ),
    serializedPayload: Type.Optional(
      Type.String({
        description:
          'The serialized payload that is verified by one or more `signatures`. The encoding and semantic meaning of this payload must match what is set in `content_type`.',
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
    ref: 'GenericSignedAttestation',
    description:
      'An attestation wrapper that uses the Grafeas `Signature` message. This attestation must define the `serialized_payload` that the `signatures` verify and any metadata necessary to interpret that plaintext. The signatures should always be over the `serialized_payload` bytestring.',
  },
)

export type GenericSignedAttestation = Static<typeof GenericSignedAttestationSchema>

export const PgpSignedAttestationSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.Union([Type.Literal('CONTENT_TYPE_UNSPECIFIED'), Type.Literal('SIMPLE_SIGNING_JSON')], {
        description:
          'Type (for example schema) of the attestation payload that was signed. The verifier must ensure that the provided type is one that the verifier supports, and that the attestation payload is a valid instantiation of that type (for example by validating a JSON schema).',
      }),
    ),
    pgpKeyId: Type.Optional(
      Type.String({
        description:
          'The cryptographic fingerprint of the key used to generate the signature, as output by, e.g. `gpg --list-keys`. This should be the version 4, full 160-bit fingerprint, expressed as a 40 character hexadecimal string. See https://tools.ietf.org/html/rfc4880#section-12.2 for details. Implementations may choose to acknowledge "LONG", "SHORT", or other abbreviated key IDs, but only the full fingerprint is guaranteed to work. In gpg, the full fingerprint can be retrieved from the `fpr` field returned when calling --list-keys with --with-colons. For example: ``` gpg --with-colons --with-fingerprint --force-v4-certs \\ --list-keys attester@example.com tru::1:1513631572:0:3:1:5 pub:...... fpr:::::::::24FF6481B76AC91E66A00AC657A93A81EF3AE6FB: ``` Above, the fingerprint is `24FF6481B76AC91E66A00AC657A93A81EF3AE6FB`.',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'Required. The raw content of the signature, as output by GNU Privacy Guard (GPG) or equivalent. Since this message only supports attached signatures, the payload that was signed must be attached. While the signature format supported is dependent on the verification implementation, currently only ASCII-armored (`--armor` to gpg), non-clearsigned (`--sign` rather than `--clearsign` to gpg) are supported. Concretely, `gpg --sign --armor --output=signature.gpg payload.json` will create the signature content expected in this field in `signature.gpg` for the `payload.json` attestation payload.',
      }),
    ),
  },
  {
    ref: 'PgpSignedAttestation',
    description:
      'An attestation wrapper with a PGP-compatible signature. This message only supports `ATTACHED` signatures, where the payload that is signed is included alongside the signature itself in the same file.',
  },
)

export type PgpSignedAttestation = Static<typeof PgpSignedAttestationSchema>

export const AttestationSchema = Type.Object(
  {
    genericSignedAttestation: Type.Optional(GenericSignedAttestationSchema),
    pgpSignedAttestation: Type.Optional(PgpSignedAttestationSchema),
  },
  {
    ref: 'Attestation',
    description:
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for look-up (how to find this attestation if you already know the authority and artifact to be verified) and intent (which authority was this attestation intended to sign for).',
  },
)

export type Attestation = Static<typeof AttestationSchema>

export const HintSchema = Type.Object(
  {
    humanReadableName: Type.Optional(
      Type.String({
        description:
          'Required. The human readable name of this attestation authority, for example "qa".',
      }),
    ),
  },
  {
    ref: 'Hint',
    description:
      'This submessage provides human-readable hints about the purpose of the authority. Because the name of a note acts as its resource reference, it is important to disambiguate the canonical name of the Note (which might be a UUID for security purposes) from "readable" names more suitable for debug output. Note that these hints should not be used to look up authorities in security sensitive contexts, such as when looking up attestations to verify.',
  },
)

export type Hint = Static<typeof HintSchema>

export const AuthoritySchema = Type.Object(
  { hint: Type.Optional(HintSchema) },
  {
    ref: 'Authority',
    description:
      'Note kind that represents a logical attestation "role" or "authority". For example, an organization might have one `Authority` for "QA" and one for "build". This note is intended to act strictly as a grouping mechanism for the attached occurrences (Attestations). This grouping mechanism also provides a security boundary, since IAM ACLs gate the ability for a principle to attach an occurrence to a given note. It also provides a single point of lookup to find all attached attestation occurrences, even if they don\'t all live in the same project.',
  },
)

export type Authority = Static<typeof AuthoritySchema>

export const FingerprintSchema = Type.Object(
  {
    v1Name: Type.Optional(
      Type.String({
        description:
          "Required. The layer ID of the final layer in the Docker image's v1 representation.",
      }),
    ),
    v2Blob: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The ordered list of v2 blobs that represent a given image.',
      }),
    ),
    v2Name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the image\'s v2 blobs computed via: [bottom] := v2_blobbottom := sha256(v2_blob[N] + " " + v2_name[N+1]) Only the name of the final blob is kept.',
      }),
    ),
  },
  {
    ref: 'Fingerprint',
    description: 'A set of properties that uniquely identify a given Docker image.',
  },
)

export type Fingerprint = Static<typeof FingerprintSchema>

export const BasisSchema = Type.Object(
  {
    fingerprint: Type.Optional(FingerprintSchema),
    resourceUrl: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The resource_url for the resource representing the basis of associated occurrence images.',
      }),
    ),
  },
  {
    ref: 'Basis',
    description:
      'Basis describes the base image portion (Note) of the DockerImage relationship. Linked occurrences are derived from this or an equivalent image via: FROM Or an equivalent reference, e.g. a tag of the resource_url.',
  },
)

export type Basis = Static<typeof BasisSchema>

export const BuildSignatureSchema = Type.Object(
  {
    keyId: Type.Optional(
      Type.String({
        description:
          'An ID for the key used to sign. This could be either an ID for the key stored in `public_key` (such as the ID or fingerprint for a PGP key, or the CN for a cert), or a reference to an external key (such as a reference to a key in Cloud Key Management Service).',
      }),
    ),
    keyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('KEY_TYPE_UNSPECIFIED'),
          Type.Literal('PGP_ASCII_ARMORED'),
          Type.Literal('PKIX_PEM'),
        ],
        {
          description:
            'The type of the key, either stored in `public_key` or referenced in `key_id`.',
        },
      ),
    ),
    publicKey: Type.Optional(
      Type.String({
        description:
          'Public key of the builder which can be used to verify that the related findings are valid and unchanged. If `key_type` is empty, this defaults to PEM encoded public keys. This field may be empty if `key_id` references an external key. For Cloud Build based signatures, this is a PEM encoded public key. To verify the Cloud Build signature, place the contents of this field into a file (public.pem). The signature field is base64-decoded into its binary representation in signature.bin, and the provenance bytes from `BuildDetails` are base64-decoded into a binary representation in signed.bin. OpenSSL can then verify the signature: `openssl sha256 -verify public.pem -signature signature.bin signed.bin`',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'Required. Signature of the related `BuildProvenance`. In JSON, this is base-64 encoded.',
      }),
    ),
  },
  {
    ref: 'BuildSignature',
    description: 'Message encapsulating the signature of the verified build.',
  },
)

export type BuildSignature = Static<typeof BuildSignatureSchema>

export const BuildSchema = Type.Object(
  {
    builderVersion: Type.Optional(
      Type.String({
        description: 'Required. Immutable. Version of the builder which produced this build.',
      }),
    ),
    signature: Type.Optional(BuildSignatureSchema),
  },
  {
    ref: 'Build',
    description:
      "Note holding the version of the provider's builder and the signature of the provenance message in the build details occurrence.",
  },
)

export type Build = Static<typeof BuildSchema>

export const DeployableSchema = Type.Object(
  {
    resourceUri: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. Resource URI for the artifact being deployed.',
      }),
    ),
  },
  { ref: 'Deployable', description: 'An artifact that can be deployed in some runtime.' },
)

export type Deployable = Static<typeof DeployableSchema>

export const DiscoverySchema = Type.Object(
  {
    analysisKind: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOTE_KIND_UNSPECIFIED'),
          Type.Literal('VULNERABILITY'),
          Type.Literal('BUILD'),
          Type.Literal('IMAGE'),
          Type.Literal('PACKAGE'),
          Type.Literal('DEPLOYMENT'),
          Type.Literal('DISCOVERY'),
          Type.Literal('ATTESTATION'),
          Type.Literal('INTOTO'),
          Type.Literal('SBOM'),
          Type.Literal('SPDX_PACKAGE'),
          Type.Literal('SPDX_FILE'),
          Type.Literal('SPDX_RELATIONSHIP'),
          Type.Literal('VULNERABILITY_ASSESSMENT'),
          Type.Literal('SBOM_REFERENCE'),
        ],
        {
          description:
            'Required. Immutable. The kind of analysis that is handled by this discovery.',
        },
      ),
    ),
  },
  {
    ref: 'Discovery',
    description:
      "A note that indicates a type of analysis a provider would perform. This note exists in a provider's project. A `Discovery` occurrence is created in a consumer's project at the start of analysis.",
  },
)

export type Discovery = Static<typeof DiscoverySchema>

export const SigningKeySchema = Type.Object(
  {
    keyId: Type.Optional(
      Type.String({ description: 'key_id is an identifier for the signing key.' }),
    ),
    keyScheme: Type.Optional(
      Type.String({
        description:
          'This field contains the corresponding signature scheme. Eg: "rsassa-pss-sha256".',
      }),
    ),
    keyType: Type.Optional(
      Type.String({
        description:
          'This field identifies the specific signing method. Eg: "rsa", "ed25519", and "ecdsa".',
      }),
    ),
    publicKeyValue: Type.Optional(
      Type.String({ description: 'This field contains the actual public key.' }),
    ),
  },
  {
    ref: 'SigningKey',
    description:
      'This defines the format used to record keys used in the software supply chain. An in-toto link is attested using one or more keys defined in the in-toto layout. An example of this is: { "key_id": "776a00e29f3559e0141b3b096f696abc6cfb0c657ab40f441132b345b0...", "key_type": "rsa", "public_key_value": "-----BEGIN PUBLIC KEY-----\\nMIIBojANBgkqhkiG9w0B...", "key_scheme": "rsassa-pss-sha256" } The format for in-toto\'s key definition can be found in section 4.2 of the in-toto specification.',
  },
)

export type SigningKey = Static<typeof SigningKeySchema>

export const InTotoSchema = Type.Object(
  {
    expectedCommand: Type.Optional(
      Type.Array(Type.String(), {
        description: 'This field contains the expected command used to perform the step.',
      }),
    ),
    expectedMaterials: Type.Optional(
      Type.Array(ArtifactRuleSchema, {
        description:
          'The following fields contain in-toto artifact rules identifying the artifacts that enter this supply chain step, and exit the supply chain step, i.e. materials and products of the step.',
      }),
    ),
    expectedProducts: Type.Optional(Type.Array(ArtifactRuleSchema)),
    signingKeys: Type.Optional(
      Type.Array(SigningKeySchema, {
        description:
          'This field contains the public keys that can be used to verify the signatures on the step metadata.',
      }),
    ),
    stepName: Type.Optional(
      Type.String({
        description: 'This field identifies the name of the step in the supply chain.',
      }),
    ),
    threshold: Type.Optional(
      Type.String({
        description:
          "This field contains a value that indicates the minimum number of keys that need to be used to sign the step's in-toto link.",
      }),
    ),
  },
  {
    ref: 'InToto',
    description:
      'This contains the fields corresponding to the definition of a software supply chain step in an in-toto layout. This information goes into a Grafeas note.',
  },
)

export type InToto = Static<typeof InTotoSchema>

export const DigestSchema = Type.Object(
  {
    algo: Type.Optional(Type.String({ description: '`SHA1`, `SHA512` etc.' })),
    digestBytes: Type.Optional(Type.String({ description: 'Value of the digest.' })),
  },
  { ref: 'Digest', description: 'Digest information.' },
)

export type Digest = Static<typeof DigestSchema>

export const VersionSchema = Type.Object(
  {
    epoch: Type.Optional(
      Type.Integer({ description: 'Used to correct mistakes in the version numbering scheme.' }),
    ),
    inclusive: Type.Optional(
      Type.Boolean({
        description:
          'Whether this version is specifying part of an inclusive range. Grafeas does not have the capability to specify version ranges; instead we have fields that specify start version and end versions. At times this is insufficient - we also need to specify whether the version is included in the range or is excluded from the range. This boolean is expected to be set to true when the version is included in a range.',
      }),
    ),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERSION_KIND_UNSPECIFIED'),
          Type.Literal('NORMAL'),
          Type.Literal('MINIMUM'),
          Type.Literal('MAXIMUM'),
        ],
        {
          description:
            'Required. Distinguishes between sentinel MIN/MAX versions and normal versions.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required only when version kind is NORMAL. The main part of the version name.',
      }),
    ),
    revision: Type.Optional(
      Type.String({ description: 'The iteration of the package build from the above version.' }),
    ),
  },
  {
    ref: 'Version',
    description: 'Version contains structured information about the version of a package.',
  },
)

export type Version = Static<typeof VersionSchema>

export const DistributionSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union(
        [Type.Literal('ARCHITECTURE_UNSPECIFIED'), Type.Literal('X86'), Type.Literal('X64')],
        {
          description:
            'The CPU architecture for which packages in this distribution channel were built.',
        },
      ),
    ),
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Required. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The distribution channel-specific description of this package.',
      }),
    ),
    latestVersion: Type.Optional(VersionSchema),
    maintainer: Type.Optional(
      Type.String({ description: 'A freeform string denoting the maintainer of this package.' }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The distribution channel-specific homepage for this package.' }),
    ),
  },
  {
    ref: 'Distribution',
    description:
      "This represents a particular channel of distribution for a given package. E.g., Debian's jessie-backports dpkg mirror.",
  },
)

export type Distribution = Static<typeof DistributionSchema>

export const LicenseSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: 'Comments' })),
    expression: Type.Optional(
      Type.String({
        description:
          'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
      }),
    ),
  },
  { ref: 'License', description: 'License information.' },
)

export type License = Static<typeof LicenseSchema>

export const PackageSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union(
        [Type.Literal('ARCHITECTURE_UNSPECIFIED'), Type.Literal('X86'), Type.Literal('X64')],
        {
          description:
            'The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
        },
      ),
    ),
    cpeUri: Type.Optional(
      Type.String({
        description:
          'The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of this package.' })),
    digest: Type.Optional(
      Type.Array(DigestSchema, {
        description:
          'Hash value, typically a file digest, that allows unique identification a specific package.',
      }),
    ),
    distribution: Type.Optional(
      Type.Array(DistributionSchema, {
        description: 'The various channels by which a package is distributed.',
      }),
    ),
    license: Type.Optional(LicenseSchema),
    maintainer: Type.Optional(
      Type.String({ description: 'A freeform text denoting the maintainer of this package.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. Immutable. The name of the package.' }),
    ),
    packageType: Type.Optional(
      Type.String({
        description:
          'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The homepage for this package.' })),
    version: Type.Optional(VersionSchema),
  },
  { ref: 'Package', description: 'Package represents a particular package version.' },
)

export type Package = Static<typeof PackageSchema>

export const DocumentNoteSchema = Type.Object(
  {
    dataLicence: Type.Optional(
      Type.String({
        description:
          'Compliance with the SPDX specification includes populating the SPDX fields therein with data related to such fields ("SPDX-Metadata")',
      }),
    ),
    spdxVersion: Type.Optional(
      Type.String({
        description:
          'Provide a reference number that can be used to understand how to parse and interpret the rest of the file',
      }),
    ),
  },
  {
    ref: 'DocumentNote',
    description:
      'DocumentNote represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  },
)

export type DocumentNote = Static<typeof DocumentNoteSchema>

export const SBOMReferenceNoteSchema = Type.Object(
  {
    format: Type.Optional(
      Type.String({
        description: 'The format that SBOM takes. E.g. may be spdx, cyclonedx, etc...',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version of the format that the SBOM takes. E.g. if the format is spdx, the version may be 2.3.',
      }),
    ),
  },
  { ref: 'SBOMReferenceNote', description: 'The note representing an SBOM reference.' },
)

export type SBOMReferenceNote = Static<typeof SBOMReferenceNoteSchema>

export const FileNoteSchema = Type.Object(
  {
    checksum: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Provide a unique identifier to match analysis information on each specific file in a package',
      }),
    ),
    fileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FILE_TYPE_UNSPECIFIED'),
          Type.Literal('SOURCE'),
          Type.Literal('BINARY'),
          Type.Literal('ARCHIVE'),
          Type.Literal('APPLICATION'),
          Type.Literal('AUDIO'),
          Type.Literal('IMAGE'),
          Type.Literal('TEXT'),
          Type.Literal('VIDEO'),
          Type.Literal('DOCUMENTATION'),
          Type.Literal('SPDX'),
          Type.Literal('OTHER'),
        ],
        { description: 'This field provides information about the type of file identified' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Identify the full path and filename that corresponds to the file information in this section',
      }),
    ),
  },
  {
    ref: 'FileNote',
    description:
      'FileNote represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  },
)

export type FileNote = Static<typeof FileNoteSchema>

export const ExternalRefSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union(
        [
          Type.Literal('CATEGORY_UNSPECIFIED'),
          Type.Literal('SECURITY'),
          Type.Literal('PACKAGE_MANAGER'),
          Type.Literal('PERSISTENT_ID'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
        },
      ),
    ),
    comment: Type.Optional(
      Type.String({
        description: 'Human-readable information about the purpose and target of the reference',
      }),
    ),
    locator: Type.Optional(
      Type.String({
        description:
          'The unique string with no spaces necessary to access the package-specific information, metadata, or content within the target location',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: "Type of category (e.g. 'npm' for the PACKAGE_MANAGER category)",
      }),
    ),
  },
  {
    ref: 'ExternalRef',
    description:
      'An External Reference allows a Package to reference an external source of additional information, metadata, enumerations, asset identifiers, or downloadable content believed to be relevant to the Package',
  },
)

export type ExternalRef = Static<typeof ExternalRefSchema>

export const PackageInfoNoteSchema = Type.Object(
  {
    analyzed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the file content of this package has been available for or subjected to analysis when creating the SPDX document',
      }),
    ),
    attribution: Type.Optional(
      Type.String({
        description:
          'A place for the SPDX data creator to record, at the package level, acknowledgements that may be needed to be communicated in some contexts',
      }),
    ),
    checksum: Type.Optional(
      Type.String({
        description:
          'Provide an independently reproducible mechanism that permits unique identification of a specific package that correlates to the data in this SPDX file',
      }),
    ),
    copyright: Type.Optional(
      Type.String({
        description: 'Identify the copyright holders of the package, as well as any dates present',
      }),
    ),
    detailedDescription: Type.Optional(
      Type.String({ description: 'A more detailed description of the package' }),
    ),
    downloadLocation: Type.Optional(
      Type.String({
        description:
          'This section identifies the download Universal Resource Locator (URL), or a specific location within a version control system (VCS) for the package at the time that the SPDX file was created',
      }),
    ),
    externalRefs: Type.Optional(Type.Array(ExternalRefSchema, { description: 'ExternalRef' })),
    filesLicenseInfo: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contain the license the SPDX file creator has concluded as governing the This field is to contain a list of all licenses found in the package. The relationship between licenses (i.e., conjunctive, disjunctive) is not specified in this field – it is simply a listing of all licenses found',
      }),
    ),
    homePage: Type.Optional(
      Type.String({
        description:
          "Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
      }),
    ),
    licenseDeclared: Type.Optional(LicenseSchema),
    originator: Type.Optional(
      Type.String({
        description:
          'If the package identified in the SPDX file originated from a different person or organization than identified as Package Supplier, this field identifies from where or whom the package originally came',
      }),
    ),
    packageType: Type.Optional(
      Type.String({ description: 'The type of package: OS, MAVEN, GO, GO_STDLIB, etc.' }),
    ),
    summaryDescription: Type.Optional(
      Type.String({ description: 'A short description of the package' }),
    ),
    supplier: Type.Optional(
      Type.String({
        description:
          'Identify the actual distribution source for the package/directory identified in the SPDX file',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Identify the full name of the package as given by the Package Originator',
      }),
    ),
    verificationCode: Type.Optional(
      Type.String({
        description:
          'This field provides an independently reproducible mechanism identifying specific contents of a package based on the actual files (except the SPDX file itself, if it is included in the package) that make up each package and that correlates to the data in this SPDX file',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Identify the version of the package' })),
  },
  {
    ref: 'PackageInfoNote',
    description:
      'PackageInfoNote represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  },
)

export type PackageInfoNote = Static<typeof PackageInfoNoteSchema>

export const RelationshipNoteSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIONSHIP_TYPE_UNSPECIFIED'),
          Type.Literal('DESCRIBES'),
          Type.Literal('DESCRIBED_BY'),
          Type.Literal('CONTAINS'),
          Type.Literal('CONTAINED_BY'),
          Type.Literal('DEPENDS_ON'),
          Type.Literal('DEPENDENCY_OF'),
          Type.Literal('DEPENDENCY_MANIFEST_OF'),
          Type.Literal('BUILD_DEPENDENCY_OF'),
          Type.Literal('DEV_DEPENDENCY_OF'),
          Type.Literal('OPTIONAL_DEPENDENCY_OF'),
          Type.Literal('PROVIDED_DEPENDENCY_OF'),
          Type.Literal('TEST_DEPENDENCY_OF'),
          Type.Literal('RUNTIME_DEPENDENCY_OF'),
          Type.Literal('EXAMPLE_OF'),
          Type.Literal('GENERATES'),
          Type.Literal('GENERATED_FROM'),
          Type.Literal('ANCESTOR_OF'),
          Type.Literal('DESCENDANT_OF'),
          Type.Literal('VARIANT_OF'),
          Type.Literal('DISTRIBUTION_ARTIFACT'),
          Type.Literal('PATCH_FOR'),
          Type.Literal('PATCH_APPLIED'),
          Type.Literal('COPY_OF'),
          Type.Literal('FILE_ADDED'),
          Type.Literal('FILE_DELETED'),
          Type.Literal('FILE_MODIFIED'),
          Type.Literal('EXPANDED_FROM_ARCHIVE'),
          Type.Literal('DYNAMIC_LINK'),
          Type.Literal('STATIC_LINK'),
          Type.Literal('DATA_FILE_OF'),
          Type.Literal('TEST_CASE_OF'),
          Type.Literal('BUILD_TOOL_OF'),
          Type.Literal('DEV_TOOL_OF'),
          Type.Literal('TEST_OF'),
          Type.Literal('TEST_TOOL_OF'),
          Type.Literal('DOCUMENTATION_OF'),
          Type.Literal('OPTIONAL_COMPONENT_OF'),
          Type.Literal('METAFILE_OF'),
          Type.Literal('PACKAGE_OF'),
          Type.Literal('AMENDS'),
          Type.Literal('PREREQUISITE_FOR'),
          Type.Literal('HAS_PREREQUISITE'),
          Type.Literal('OTHER'),
        ],
        { description: 'The type of relationship between the source and target SPDX elements' },
      ),
    ),
  },
  {
    ref: 'RelationshipNote',
    description:
      'RelationshipNote represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  },
)

export type RelationshipNote = Static<typeof RelationshipNoteSchema>

export const CVSSSchema = Type.Object(
  {
    attackComplexity: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACK_COMPLEXITY_UNSPECIFIED'),
          Type.Literal('ATTACK_COMPLEXITY_LOW'),
          Type.Literal('ATTACK_COMPLEXITY_HIGH'),
          Type.Literal('ATTACK_COMPLEXITY_MEDIUM'),
        ],
        { description: 'Defined in CVSS v3, CVSS v2' },
      ),
    ),
    attackVector: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACK_VECTOR_UNSPECIFIED'),
          Type.Literal('ATTACK_VECTOR_NETWORK'),
          Type.Literal('ATTACK_VECTOR_ADJACENT'),
          Type.Literal('ATTACK_VECTOR_LOCAL'),
          Type.Literal('ATTACK_VECTOR_PHYSICAL'),
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. Defined in CVSS v3, CVSS v2',
        },
      ),
    ),
    authentication: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTHENTICATION_UNSPECIFIED'),
          Type.Literal('AUTHENTICATION_MULTIPLE'),
          Type.Literal('AUTHENTICATION_SINGLE'),
          Type.Literal('AUTHENTICATION_NONE'),
        ],
        { description: 'Defined in CVSS v2' },
      ),
    ),
    availabilityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
          Type.Literal('IMPACT_PARTIAL'),
          Type.Literal('IMPACT_COMPLETE'),
        ],
        { description: 'Defined in CVSS v3, CVSS v2' },
      ),
    ),
    baseScore: Type.Optional(
      Type.Number({ description: 'The base score is a function of the base metric scores.' }),
    ),
    confidentialityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
          Type.Literal('IMPACT_PARTIAL'),
          Type.Literal('IMPACT_COMPLETE'),
        ],
        { description: 'Defined in CVSS v3, CVSS v2' },
      ),
    ),
    exploitabilityScore: Type.Optional(Type.Number()),
    impactScore: Type.Optional(Type.Number()),
    integrityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
          Type.Literal('IMPACT_PARTIAL'),
          Type.Literal('IMPACT_COMPLETE'),
        ],
        { description: 'Defined in CVSS v3, CVSS v2' },
      ),
    ),
    privilegesRequired: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIVILEGES_REQUIRED_UNSPECIFIED'),
          Type.Literal('PRIVILEGES_REQUIRED_NONE'),
          Type.Literal('PRIVILEGES_REQUIRED_LOW'),
          Type.Literal('PRIVILEGES_REQUIRED_HIGH'),
        ],
        { description: 'Defined in CVSS v3' },
      ),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCOPE_UNSPECIFIED'),
          Type.Literal('SCOPE_UNCHANGED'),
          Type.Literal('SCOPE_CHANGED'),
        ],
        { description: 'Defined in CVSS v3' },
      ),
    ),
    userInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_INTERACTION_UNSPECIFIED'),
          Type.Literal('USER_INTERACTION_NONE'),
          Type.Literal('USER_INTERACTION_REQUIRED'),
        ],
        { description: 'Defined in CVSS v3' },
      ),
    ),
  },
  {
    ref: 'CVSS',
    description:
      'Common Vulnerability Scoring System. This message is compatible with CVSS v2 and v3. For CVSS v2 details, see https://www.first.org/cvss/v2/guide CVSS v2 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v2-calculator For CVSS v3 details, see https://www.first.org/cvss/specification-document CVSS v3 calculator: https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator',
  },
)

export type CVSS = Static<typeof CVSSSchema>

export const CVSSv3Schema = Type.Object(
  {
    attackComplexity: Type.Optional(
      Type.Union([
        Type.Literal('ATTACK_COMPLEXITY_UNSPECIFIED'),
        Type.Literal('ATTACK_COMPLEXITY_LOW'),
        Type.Literal('ATTACK_COMPLEXITY_HIGH'),
      ]),
    ),
    attackVector: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACK_VECTOR_UNSPECIFIED'),
          Type.Literal('ATTACK_VECTOR_NETWORK'),
          Type.Literal('ATTACK_VECTOR_ADJACENT'),
          Type.Literal('ATTACK_VECTOR_LOCAL'),
          Type.Literal('ATTACK_VECTOR_PHYSICAL'),
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
        },
      ),
    ),
    availabilityImpact: Type.Optional(
      Type.Union([
        Type.Literal('IMPACT_UNSPECIFIED'),
        Type.Literal('IMPACT_HIGH'),
        Type.Literal('IMPACT_LOW'),
        Type.Literal('IMPACT_NONE'),
      ]),
    ),
    baseScore: Type.Optional(
      Type.Number({ description: 'The base score is a function of the base metric scores.' }),
    ),
    confidentialityImpact: Type.Optional(
      Type.Union([
        Type.Literal('IMPACT_UNSPECIFIED'),
        Type.Literal('IMPACT_HIGH'),
        Type.Literal('IMPACT_LOW'),
        Type.Literal('IMPACT_NONE'),
      ]),
    ),
    exploitabilityScore: Type.Optional(Type.Number()),
    impactScore: Type.Optional(Type.Number()),
    integrityImpact: Type.Optional(
      Type.Union([
        Type.Literal('IMPACT_UNSPECIFIED'),
        Type.Literal('IMPACT_HIGH'),
        Type.Literal('IMPACT_LOW'),
        Type.Literal('IMPACT_NONE'),
      ]),
    ),
    privilegesRequired: Type.Optional(
      Type.Union([
        Type.Literal('PRIVILEGES_REQUIRED_UNSPECIFIED'),
        Type.Literal('PRIVILEGES_REQUIRED_NONE'),
        Type.Literal('PRIVILEGES_REQUIRED_LOW'),
        Type.Literal('PRIVILEGES_REQUIRED_HIGH'),
      ]),
    ),
    scope: Type.Optional(
      Type.Union([
        Type.Literal('SCOPE_UNSPECIFIED'),
        Type.Literal('SCOPE_UNCHANGED'),
        Type.Literal('SCOPE_CHANGED'),
      ]),
    ),
    userInteraction: Type.Optional(
      Type.Union([
        Type.Literal('USER_INTERACTION_UNSPECIFIED'),
        Type.Literal('USER_INTERACTION_NONE'),
        Type.Literal('USER_INTERACTION_REQUIRED'),
      ]),
    ),
  },
  {
    ref: 'CVSSv3',
    description:
      'Deprecated. Common Vulnerability Scoring System version 3. For details, see https://www.first.org/cvss/specification-document',
  },
)

export type CVSSv3 = Static<typeof CVSSv3Schema>

export const VulnerabilityLocationSchema = Type.Object(
  {
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) format. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    package: Type.Optional(Type.String({ description: 'Required. The package being described.' })),
    version: Type.Optional(VersionSchema),
  },
  { ref: 'VulnerabilityLocation', description: 'The location of the vulnerability.' },
)

export type VulnerabilityLocation = Static<typeof VulnerabilityLocationSchema>

export const DetailSchema = Type.Object(
  {
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A vendor-specific description of this note.' }),
    ),
    fixedLocation: Type.Optional(VulnerabilityLocationSchema),
    isObsolete: Type.Optional(
      Type.Boolean({
        description:
          'Whether this detail is obsolete. Occurrences are expected not to point to obsolete details.',
      }),
    ),
    maxAffectedVersion: Type.Optional(VersionSchema),
    minAffectedVersion: Type.Optional(VersionSchema),
    package: Type.Optional(
      Type.String({
        description: 'Required. The name of the package where the vulnerability was found.',
      }),
    ),
    packageType: Type.Optional(
      Type.String({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc).',
      }),
    ),
    severityName: Type.Optional(
      Type.String({
        description: 'The severity (eg: distro assigned severity) for this vulnerability.',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The source from which the information in this Detail was obtained.',
      }),
    ),
    sourceUpdateTime: Type.Optional(
      Type.String({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      }),
    ),
    vendor: Type.Optional(Type.String({ description: 'The name of the vendor of the product.' })),
  },
  {
    ref: 'Detail',
    description:
      'Identifies all appearances of this vulnerability in the package for a specific distro/location. For example: glibc in cpe:/o:debian:debian_linux:8 for versions 2.1 - 2.2',
  },
)

export type Detail = Static<typeof DetailSchema>

export const KnowledgeBaseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The KB name (generally of the form KB[0-9]+ i.e. KB123456).' }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'A link to the KB in the Windows update catalog - https://www.catalog.update.microsoft.com/',
      }),
    ),
  },
  { ref: 'KnowledgeBase' },
)

export type KnowledgeBase = Static<typeof KnowledgeBaseSchema>

export const WindowsDetailSchema = Type.Object(
  {
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Required. The CPE URI in [cpe format](https://cpe.mitre.org/specification/) in which the vulnerability manifests. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the vulnerability.' }),
    ),
    fixingKbs: Type.Optional(
      Type.Array(KnowledgeBaseSchema, {
        description:
          "Required. The names of the KBs which have hotfixes to mitigate this vulnerability. Note that there may be multiple hotfixes (and thus multiple KBs) that mitigate a given vulnerability. Currently any listed kb's presence is considered a fix.",
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. The name of the vulnerability.' })),
  },
  { ref: 'WindowsDetail' },
)

export type WindowsDetail = Static<typeof WindowsDetailSchema>

export const VulnerabilitySchema = Type.Object(
  {
    cvssScore: Type.Optional(
      Type.Number({ description: 'The CVSS score for this vulnerability.' }),
    ),
    cvssV2: Type.Optional(CVSSSchema),
    cvssV3: Type.Optional(CVSSv3Schema),
    cvssVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('CVSS_VERSION_UNSPECIFIED'),
          Type.Literal('CVSS_VERSION_2'),
          Type.Literal('CVSS_VERSION_3'),
        ],
        { description: 'CVSS version used to populate cvss_score and severity.' },
      ),
    ),
    cwe: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of CWE for this vulnerability. For details, see: https://cwe.mitre.org/index.html',
      }),
    ),
    details: Type.Optional(
      Type.Array(DetailSchema, {
        description:
          'All information about the package to specifically identify this vulnerability. One entry per (version range and cpe_uri) the package vulnerability has manifested in.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('MINIMAL'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        { description: 'Note provider assigned impact of the vulnerability.' },
      ),
    ),
    sourceUpdateTime: Type.Optional(
      Type.String({
        description:
          'The time this information was last changed at the source. This is an upstream timestamp from the underlying information source - e.g. Ubuntu security tracker.',
      }),
    ),
    windowsDetails: Type.Optional(
      Type.Array(WindowsDetailSchema, {
        description:
          "Windows details get their own format because the information format and model don't match a normal detail. Specifically Windows updates are done as patches, thus Windows vulnerabilities really are a missing package, rather than a package being at an incorrect version.",
      }),
    ),
  },
  {
    ref: 'Vulnerability',
    description: 'Vulnerability provides metadata about a security vulnerability in a Note.',
  },
)

export type Vulnerability = Static<typeof VulnerabilitySchema>

export const ProductSchema = Type.Object(
  {
    genericUri: Type.Optional(
      Type.String({
        description:
          'Contains a URI which is vendor-specific. Example: The artifact repository URL of an image.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Token that identifies a product so that it can be referred to from other parts in the document. There is no predefined format as long as it uniquely identifies a group in the context of the current document.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the product.' })),
  },
  {
    ref: 'Product',
    description: 'Product contains information about a product and how to uniquely identify it.',
  },
)

export type Product = Static<typeof ProductSchema>

export const PublisherSchema = Type.Object(
  {
    issuingAuthority: Type.Optional(
      Type.String({
        description:
          "Provides information about the authority of the issuing party to release the document, in particular, the party's constituency and responsibilities or other obligations.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Name of the publisher. Examples: 'Google', 'Google Cloud Platform'.",
      }),
    ),
    publisherNamespace: Type.Optional(
      Type.String({
        description:
          'The context or namespace. Contains a URL which is under control of the issuing party and can be used as a globally unique identifier for that issuing party. Example: https://csaf.io',
      }),
    ),
  },
  {
    ref: 'Publisher',
    description: 'Publisher contains information about the publisher of this Note.',
  },
)

export type Publisher = Static<typeof PublisherSchema>

export const VulnerabilityAssessmentNoteSchema = Type.Object(
  {
    assessment: Type.Optional(AssessmentSchema),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Identifies the language used by this document, corresponding to IETF BCP 47 / RFC 5646.',
      }),
    ),
    longDescription: Type.Optional(
      Type.String({ description: 'A detailed description of this Vex.' }),
    ),
    product: Type.Optional(ProductSchema),
    publisher: Type.Optional(PublisherSchema),
    shortDescription: Type.Optional(
      Type.String({ description: 'A one sentence description of this Vex.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the note. E.g. `Vex-Debian-11.4`' }),
    ),
  },
  {
    ref: 'VulnerabilityAssessmentNote',
    description:
      "A single VulnerabilityAssessmentNote represents one particular product's vulnerability assessment for one CVE.",
  },
)

export type VulnerabilityAssessmentNote = Static<typeof VulnerabilityAssessmentNoteSchema>

export const NoteSchema = Type.Object(
  {
    attestationAuthority: Type.Optional(AuthoritySchema),
    baseImage: Type.Optional(BasisSchema),
    build: Type.Optional(BuildSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this note was created. This field can be used as a filter in list requests.',
      }),
    ),
    deployable: Type.Optional(DeployableSchema),
    discovery: Type.Optional(DiscoverySchema),
    expirationTime: Type.Optional(
      Type.String({
        description: 'Time of expiration for this note. Empty if note does not expire.',
      }),
    ),
    intoto: Type.Optional(InTotoSchema),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOTE_KIND_UNSPECIFIED'),
          Type.Literal('VULNERABILITY'),
          Type.Literal('BUILD'),
          Type.Literal('IMAGE'),
          Type.Literal('PACKAGE'),
          Type.Literal('DEPLOYMENT'),
          Type.Literal('DISCOVERY'),
          Type.Literal('ATTESTATION'),
          Type.Literal('INTOTO'),
          Type.Literal('SBOM'),
          Type.Literal('SPDX_PACKAGE'),
          Type.Literal('SPDX_FILE'),
          Type.Literal('SPDX_RELATIONSHIP'),
          Type.Literal('VULNERABILITY_ASSESSMENT'),
          Type.Literal('SBOM_REFERENCE'),
        ],
        {
          description:
            'Output only. The type of analysis. This field can be used as a filter in list requests.',
        },
      ),
    ),
    longDescription: Type.Optional(
      Type.String({ description: 'A detailed description of this note.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
      }),
    ),
    package: Type.Optional(PackageSchema),
    relatedNoteNames: Type.Optional(
      Type.Array(Type.String(), { description: 'Other notes related to this note.' }),
    ),
    relatedUrl: Type.Optional(
      Type.Array(RelatedUrlSchema, { description: 'URLs associated with this note.' }),
    ),
    sbom: Type.Optional(DocumentNoteSchema),
    sbomReference: Type.Optional(SBOMReferenceNoteSchema),
    shortDescription: Type.Optional(
      Type.String({ description: 'A one sentence description of this note.' }),
    ),
    spdxFile: Type.Optional(FileNoteSchema),
    spdxPackage: Type.Optional(PackageInfoNoteSchema),
    spdxRelationship: Type.Optional(RelationshipNoteSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
      }),
    ),
    vulnerability: Type.Optional(VulnerabilitySchema),
    vulnerabilityAssessment: Type.Optional(VulnerabilityAssessmentNoteSchema),
  },
  { ref: 'Note', description: 'A type of analysis that can be done for a resource.' },
)

export type Note = Static<typeof NoteSchema>

export const BatchCreateNotesRequestSchema = Type.Object(
  {
    notes: Type.Optional(
      Type.Record(Type.String(), NoteSchema, {
        description:
          'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
      }),
    ),
  },
  { ref: 'BatchCreateNotesRequest', description: 'Request to create notes in batch.' },
)

export type BatchCreateNotesRequest = Static<typeof BatchCreateNotesRequestSchema>

export const BatchCreateNotesResponseSchema = Type.Object(
  { notes: Type.Optional(Type.Array(NoteSchema, { description: 'The notes that were created.' })) },
  { ref: 'BatchCreateNotesResponse', description: 'Response for creating notes in batch.' },
)

export type BatchCreateNotesResponse = Static<typeof BatchCreateNotesResponseSchema>

export const DetailsSchema = Type.Object(
  { attestation: Type.Optional(AttestationSchema) },
  { ref: 'Details', description: 'Details of an attestation occurrence.' },
)

export type Details = Static<typeof DetailsSchema>

export const CommandSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Command-line arguments used when executing this command.',
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description:
          'Working directory (relative to project source root) used when running this command.',
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Environment variables set before running this command.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Optional unique identifier for this command, used in wait_for to reference this command as a dependency.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Name of the command, as presented on the command line, or if the command is packaged as a Docker container, as presented to `docker pull`.',
      }),
    ),
    waitFor: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The ID(s) of the command(s) that this command depends on.',
      }),
    ),
  },
  {
    ref: 'Command',
    description: 'Command describes a step performed as part of the build pipeline.',
  },
)

export type Command = Static<typeof CommandSchema>

export const ProjectRepoIdSchema = Type.Object(
  {
    projectId: Type.Optional(Type.String({ description: 'The ID of the project.' })),
    repoName: Type.Optional(
      Type.String({ description: 'The name of the repo. Leave empty for the default repo.' }),
    ),
  },
  {
    ref: 'ProjectRepoId',
    description:
      'Selects a repo using a Google Cloud Platform project ID (e.g., winged-cargo-31) and a repo name within that project.',
  },
)

export type ProjectRepoId = Static<typeof ProjectRepoIdSchema>

export const RepoIdSchema = Type.Object(
  {
    projectRepoId: Type.Optional(ProjectRepoIdSchema),
    uid: Type.Optional(
      Type.String({ description: 'A server-assigned, globally unique identifier.' }),
    ),
  },
  { ref: 'RepoId', description: 'A unique identifier for a Cloud Repo.' },
)

export type RepoId = Static<typeof RepoIdSchema>

export const CloudRepoSourceContextSchema = Type.Object(
  {
    aliasContext: Type.Optional(AliasContextSchema),
    repoId: Type.Optional(RepoIdSchema),
    revisionId: Type.Optional(Type.String({ description: 'A revision ID.' })),
  },
  {
    ref: 'CloudRepoSourceContext',
    description:
      'A CloudRepoSourceContext denotes a particular revision in a Google Cloud Source Repo.',
  },
)

export type CloudRepoSourceContext = Static<typeof CloudRepoSourceContextSchema>

export const GerritSourceContextSchema = Type.Object(
  {
    aliasContext: Type.Optional(AliasContextSchema),
    gerritProject: Type.Optional(
      Type.String({
        description:
          'The full project name within the host. Projects may be nested, so "project/subproject" is a valid project name. The "repo name" is the hostURI/project.',
      }),
    ),
    hostUri: Type.Optional(Type.String({ description: 'The URI of a running Gerrit instance.' })),
    revisionId: Type.Optional(Type.String({ description: 'A revision (commit) ID.' })),
  },
  { ref: 'GerritSourceContext', description: 'A SourceContext referring to a Gerrit project.' },
)

export type GerritSourceContext = Static<typeof GerritSourceContextSchema>

export const GitSourceContextSchema = Type.Object(
  {
    revisionId: Type.Optional(Type.String({ description: 'Git commit hash.' })),
    url: Type.Optional(Type.String({ description: 'Git repository URL.' })),
  },
  {
    ref: 'GitSourceContext',
    description:
      'A GitSourceContext denotes a particular revision in a third party Git repository (e.g., GitHub).',
  },
)

export type GitSourceContext = Static<typeof GitSourceContextSchema>

export const SourceContextSchema = Type.Object(
  {
    cloudRepo: Type.Optional(CloudRepoSourceContextSchema),
    gerrit: Type.Optional(GerritSourceContextSchema),
    git: Type.Optional(GitSourceContextSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels with user defined metadata.',
      }),
    ),
  },
  {
    ref: 'SourceContext',
    description:
      'A SourceContext is a reference to a tree of files. A SourceContext together with a path point to a unique revision of a single file or directory.',
  },
)

export type SourceContext = Static<typeof SourceContextSchema>

export const HashSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('HASH_TYPE_UNSPECIFIED'),
          Type.Literal('SHA256'),
          Type.Literal('GO_MODULE_H1'),
          Type.Literal('SHA512'),
        ],
        { description: 'Required. The type of hash that was performed.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'Required. The hash value.' })),
  },
  { ref: 'Hash', description: 'Container message for hash values.' },
)

export type Hash = Static<typeof HashSchema>

export const FileHashesSchema = Type.Object(
  {
    fileHash: Type.Optional(
      Type.Array(HashSchema, { description: 'Required. Collection of file hashes.' }),
    ),
  },
  {
    ref: 'FileHashes',
    description:
      'Container message for hashes of byte content of files, used in source messages to verify integrity of source input to the build.',
  },
)

export type FileHashes = Static<typeof FileHashesSchema>

export const SourceSchema = Type.Object(
  {
    additionalContexts: Type.Optional(
      Type.Array(SourceContextSchema, {
        description:
          'If provided, some of the source code used for the build may be found in these locations, in the case where the source repository had multiple remotes or submodules. This list will not include the context specified in the context field.',
      }),
    ),
    artifactStorageSourceUri: Type.Optional(
      Type.String({
        description:
          'If provided, the input binary artifacts for the build came from this location.',
      }),
    ),
    context: Type.Optional(SourceContextSchema),
    fileHashes: Type.Optional(
      Type.Record(Type.String(), FileHashesSchema, {
        description:
          'Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (.tar.gz), the FileHash will be for the single path to that file.',
      }),
    ),
  },
  { ref: 'Source', description: 'Source describes the location of the source used for the build.' },
)

export type Source = Static<typeof SourceSchema>

export const BuildProvenanceSchema = Type.Object(
  {
    buildOptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Special options applied to this build. This is a catch-all field where build providers can enter any desired additional details.',
      }),
    ),
    builderVersion: Type.Optional(
      Type.String({
        description: 'Version string of the builder at the time this build was executed.',
      }),
    ),
    builtArtifacts: Type.Optional(
      Type.Array(ArtifactSchema, { description: 'Output of the build.' }),
    ),
    commands: Type.Optional(
      Type.Array(CommandSchema, { description: 'Commands requested by the build.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Time at which the build was created.' })),
    creator: Type.Optional(
      Type.String({
        description:
          "E-mail address of the user who initiated this build. Note that this was the user's e-mail address at the time the build was initiated; this address may not represent the same end-user for all time.",
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'Time at which execution of the build was finished.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Required. Unique identifier of the build.' })),
    logsUri: Type.Optional(
      Type.String({ description: 'URI where any logs for this provenance were written.' }),
    ),
    projectId: Type.Optional(Type.String({ description: 'ID of the project.' })),
    sourceProvenance: Type.Optional(SourceSchema),
    startTime: Type.Optional(
      Type.String({ description: 'Time at which execution of the build was started.' }),
    ),
    triggerId: Type.Optional(
      Type.String({
        description: 'Trigger identifier if the build was triggered automatically; empty if not.',
      }),
    ),
  },
  {
    ref: 'BuildProvenance',
    description:
      'Provenance of a build. Contains all information needed to verify the full details about the build from source to completion.',
  },
)

export type BuildProvenance = Static<typeof BuildProvenanceSchema>

export const GrafeasV1beta1BuildDetailsSchema = Type.Object(
  {
    provenance: Type.Optional(BuildProvenanceSchema),
    provenanceBytes: Type.Optional(
      Type.String({
        description:
          'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
      }),
    ),
  },
  { ref: 'GrafeasV1beta1BuildDetails', description: 'Details of a build occurrence.' },
)

export type GrafeasV1beta1BuildDetails = Static<typeof GrafeasV1beta1BuildDetailsSchema>

export const DeploymentSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: 'Address of the runtime element hosting this deployment.' }),
    ),
    config: Type.Optional(
      Type.String({ description: 'Configuration used to create this deployment.' }),
    ),
    deployTime: Type.Optional(
      Type.String({ description: 'Required. Beginning of the lifetime of this deployment.' }),
    ),
    platform: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLATFORM_UNSPECIFIED'),
          Type.Literal('GKE'),
          Type.Literal('FLEX'),
          Type.Literal('CUSTOM'),
        ],
        { description: 'Platform hosting this deployment.' },
      ),
    ),
    resourceUri: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Resource URI for the artifact being deployed taken from the deployable field with the same name.',
      }),
    ),
    undeployTime: Type.Optional(
      Type.String({ description: 'End of the lifetime of this deployment.' }),
    ),
    userEmail: Type.Optional(
      Type.String({ description: 'Identity of the user that triggered this deployment.' }),
    ),
  },
  {
    ref: 'Deployment',
    description: 'The period during which some deployable was active in a runtime.',
  },
)

export type Deployment = Static<typeof DeploymentSchema>

export const GrafeasV1beta1DeploymentDetailsSchema = Type.Object(
  { deployment: Type.Optional(DeploymentSchema) },
  { ref: 'GrafeasV1beta1DeploymentDetails', description: 'Details of a deployment occurrence.' },
)

export type GrafeasV1beta1DeploymentDetails = Static<typeof GrafeasV1beta1DeploymentDetailsSchema>

export const LayerSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.String({ description: 'The recovered arguments to the Dockerfile directive.' }),
    ),
    directive: Type.Optional(
      Type.Union(
        [
          Type.Literal('DIRECTIVE_UNSPECIFIED'),
          Type.Literal('MAINTAINER'),
          Type.Literal('RUN'),
          Type.Literal('CMD'),
          Type.Literal('LABEL'),
          Type.Literal('EXPOSE'),
          Type.Literal('ENV'),
          Type.Literal('ADD'),
          Type.Literal('COPY'),
          Type.Literal('ENTRYPOINT'),
          Type.Literal('VOLUME'),
          Type.Literal('USER'),
          Type.Literal('WORKDIR'),
          Type.Literal('ARG'),
          Type.Literal('ONBUILD'),
          Type.Literal('STOPSIGNAL'),
          Type.Literal('HEALTHCHECK'),
          Type.Literal('SHELL'),
        ],
        {
          description: 'Required. The recovered Dockerfile directive used to construct this layer.',
        },
      ),
    ),
  },
  { ref: 'Layer', description: 'Layer holds metadata specific to a layer of a Docker image.' },
)

export type Layer = Static<typeof LayerSchema>

export const DerivedSchema = Type.Object(
  {
    baseResourceUrl: Type.Optional(
      Type.String({
        description:
          'Output only. This contains the base image URL for the derived image occurrence.',
      }),
    ),
    distance: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of layers by which this image differs from the associated image basis.',
      }),
    ),
    fingerprint: Type.Optional(FingerprintSchema),
    layerInfo: Type.Optional(
      Type.Array(LayerSchema, {
        description:
          'This contains layer-specific metadata, if populated it has length "distance" and is ordered with [distance] being the layer immediately following the base image and [1] being the final layer.',
      }),
    ),
  },
  {
    ref: 'Derived',
    description:
      'Derived describes the derived image portion (Occurrence) of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
  },
)

export type Derived = Static<typeof DerivedSchema>

export const GrafeasV1beta1ImageDetailsSchema = Type.Object(
  { derivedImage: Type.Optional(DerivedSchema) },
  { ref: 'GrafeasV1beta1ImageDetails', description: 'Details of an image occurrence.' },
)

export type GrafeasV1beta1ImageDetails = Static<typeof GrafeasV1beta1ImageDetailsSchema>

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

export const DiscoveredSchema = Type.Object(
  {
    analysisCompleted: Type.Optional(AnalysisCompletedSchema),
    analysisError: Type.Optional(
      Type.Array(StatusSchema, {
        description:
          'Indicates any errors encountered during analysis of a resource. There could be 0 or more of these errors.',
      }),
    ),
    analysisStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANALYSIS_STATUS_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('SCANNING'),
          Type.Literal('FINISHED_SUCCESS'),
          Type.Literal('COMPLETE'),
          Type.Literal('FINISHED_FAILED'),
          Type.Literal('FINISHED_UNSUPPORTED'),
        ],
        { description: 'The status of discovery for the resource.' },
      ),
    ),
    analysisStatusError: Type.Optional(StatusSchema),
    continuousAnalysis: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTINUOUS_ANALYSIS_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('INACTIVE'),
        ],
        { description: 'Whether the resource is continuously analyzed.' },
      ),
    ),
    lastAnalysisTime: Type.Optional(
      Type.String({
        description:
          'The last time continuous analysis was done for this resource. Deprecated, do not use.',
      }),
    ),
  },
  {
    ref: 'Discovered',
    description: 'Provides information about the analysis status of a discovered resource.',
  },
)

export type Discovered = Static<typeof DiscoveredSchema>

export const GrafeasV1beta1DiscoveryDetailsSchema = Type.Object(
  { discovered: Type.Optional(DiscoveredSchema) },
  { ref: 'GrafeasV1beta1DiscoveryDetails', description: 'Details of a discovery occurrence.' },
)

export type GrafeasV1beta1DiscoveryDetails = Static<typeof GrafeasV1beta1DiscoveryDetailsSchema>

export const EnvelopeSignatureSchema = Type.Object(
  { keyid: Type.Optional(Type.String()), sig: Type.Optional(Type.String()) },
  { ref: 'EnvelopeSignature' },
)

export type EnvelopeSignature = Static<typeof EnvelopeSignatureSchema>

export const EnvelopeSchema = Type.Object(
  {
    payload: Type.Optional(Type.String()),
    payloadType: Type.Optional(Type.String()),
    signatures: Type.Optional(Type.Array(EnvelopeSignatureSchema)),
  },
  {
    ref: 'Envelope',
    description:
      'MUST match https://github.com/secure-systems-lab/dsse/blob/master/envelope.proto. An authenticated message of arbitrary type.',
  },
)

export type Envelope = Static<typeof EnvelopeSchema>

export const LocationSchema = Type.Object(
  {
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The path from which we gathered that this package/version is installed.',
      }),
    ),
    version: Type.Optional(VersionSchema),
  },
  {
    ref: 'Location',
    description:
      "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
  },
)

export type Location = Static<typeof LocationSchema>

export const InstallationSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union(
        [Type.Literal('ARCHITECTURE_UNSPECIFIED'), Type.Literal('X86'), Type.Literal('X64')],
        {
          description:
            'Output only. The CPU architecture for which packages in this distribution channel were built. Architecture will be blank for language packages.',
          readOnly: true,
        },
      ),
    ),
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Output only. The cpe_uri in [CPE format](https://cpe.mitre.org/specification/) denoting the package manager version distributing a package. The cpe_uri will be blank for language packages.',
        readOnly: true,
      }),
    ),
    license: Type.Optional(LicenseSchema),
    location: Type.Optional(
      Type.Array(LocationSchema, {
        description:
          'All of the places within the filesystem versions of this package have been found.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Required. Output only. The name of the installed package.',
        readOnly: true,
      }),
    ),
    packageType: Type.Optional(
      Type.String({
        description:
          'Output only. The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
        readOnly: true,
      }),
    ),
    version: Type.Optional(VersionSchema),
  },
  {
    ref: 'Installation',
    description: 'This represents how a particular software package may be installed on a system.',
  },
)

export type Installation = Static<typeof InstallationSchema>

export const GrafeasV1beta1PackageDetailsSchema = Type.Object(
  { installation: Type.Optional(InstallationSchema) },
  { ref: 'GrafeasV1beta1PackageDetails', description: 'Details of a package occurrence.' },
)

export type GrafeasV1beta1PackageDetails = Static<typeof GrafeasV1beta1PackageDetailsSchema>

export const GrafeasV1beta1IntotoSignatureSchema = Type.Object(
  { keyid: Type.Optional(Type.String()), sig: Type.Optional(Type.String()) },
  {
    ref: 'GrafeasV1beta1IntotoSignature',
    description: 'A signature object consists of the KeyID used and the signature itself.',
  },
)

export type GrafeasV1beta1IntotoSignature = Static<typeof GrafeasV1beta1IntotoSignatureSchema>

export const ByProductsSchema = Type.Object(
  { customValues: Type.Optional(Type.Record(Type.String(), Type.String())) },
  {
    ref: 'ByProducts',
    description:
      'Defines an object for the byproducts field in in-toto links. The suggested fields are "stderr", "stdout", and "return-value".',
  },
)

export type ByProducts = Static<typeof ByProductsSchema>

export const EnvironmentSchema = Type.Object(
  { customValues: Type.Optional(Type.Record(Type.String(), Type.String())) },
  {
    ref: 'Environment',
    description:
      'Defines an object for the environment field in in-toto links. The suggested fields are "variables", "filesystem", and "workdir".',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const GrafeasV1beta1IntotoArtifactSchema = Type.Object(
  { hashes: Type.Optional(ArtifactHashesSchema), resourceUri: Type.Optional(Type.String()) },
  { ref: 'GrafeasV1beta1IntotoArtifact' },
)

export type GrafeasV1beta1IntotoArtifact = Static<typeof GrafeasV1beta1IntotoArtifactSchema>

export const LinkSchema = Type.Object(
  {
    byproducts: Type.Optional(ByProductsSchema),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field contains the full command executed for the step. This can also be empty if links are generated for operations that aren\'t directly mapped to a specific command. Each term in the command is an independent string in the list. An example of a command in the in-toto metadata field is: "command": ["git", "clone", "https://github.com/in-toto/demo-project.git"]',
      }),
    ),
    environment: Type.Optional(EnvironmentSchema),
    materials: Type.Optional(
      Type.Array(GrafeasV1beta1IntotoArtifactSchema, {
        description:
          'Materials are the supply chain artifacts that go into the step and are used for the operation performed. The key of the map is the path of the artifact and the structure contains the recorded hash information. An example is: "materials": [ { "resource_uri": "foo/bar", "hashes": { "sha256": "ebebf...", : } } ]',
      }),
    ),
    products: Type.Optional(
      Type.Array(GrafeasV1beta1IntotoArtifactSchema, {
        description:
          'Products are the supply chain artifacts generated as a result of the step. The structure is identical to that of materials.',
      }),
    ),
  },
  { ref: 'Link', description: 'This corresponds to an in-toto link.' },
)

export type Link = Static<typeof LinkSchema>

export const GrafeasV1beta1IntotoDetailsSchema = Type.Object(
  {
    signatures: Type.Optional(Type.Array(GrafeasV1beta1IntotoSignatureSchema)),
    signed: Type.Optional(LinkSchema),
  },
  {
    ref: 'GrafeasV1beta1IntotoDetails',
    description:
      'This corresponds to a signed in-toto link - it is made up of one or more signatures and the in-toto link itself. This is used for occurrences of a Grafeas in-toto note.',
  },
)

export type GrafeasV1beta1IntotoDetails = Static<typeof GrafeasV1beta1IntotoDetailsSchema>

export const ResourceSchema = Type.Object(
  {
    contentHash: Type.Optional(HashSchema),
    name: Type.Optional(
      Type.String({
        description:
          'Deprecated, do not use. Use uri instead. The name of the resource. For example, the name of a Docker image - "Debian".',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The unique URI of the resource. For example, `https://gcr.io/project/image@sha256:foo` for a Docker image.',
      }),
    ),
  },
  {
    ref: 'Resource',
    description: 'An entity that can have metadata. For example, a Docker image.',
  },
)

export type Resource = Static<typeof ResourceSchema>

export const DocumentOccurrenceSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Identify when the SPDX file was originally created. The date is to be specified according to combined date and time in UTC format as specified in ISO 8601 standard',
      }),
    ),
    creatorComment: Type.Optional(
      Type.String({
        description:
          'A field for creators of the SPDX file to provide general comments about the creation of the SPDX file or any other relevant comment not included in the other fields',
      }),
    ),
    creators: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Identify who (or what, in the case of a tool) created the SPDX file. If the SPDX file was created by an individual, indicate the person's name",
      }),
    ),
    documentComment: Type.Optional(
      Type.String({
        description:
          'A field for creators of the SPDX file content to provide comments to the consumers of the SPDX document',
      }),
    ),
    externalDocumentRefs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Identify any external SPDX documents referenced within this SPDX document',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Identify the current SPDX document which may be referenced in relationships by other files, packages internally and documents externally',
      }),
    ),
    licenseListVersion: Type.Optional(
      Type.String({
        description:
          'A field for creators of the SPDX file to provide the version of the SPDX License List used when the SPDX file was created',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Provide an SPDX document specific namespace as a unique absolute Uniform Resource Identifier (URI) as specified in RFC-3986, with the exception of the ‘#’ delimiter',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Identify name of this document as designated by creator' }),
    ),
  },
  {
    ref: 'DocumentOccurrence',
    description:
      'DocumentOccurrence represents an SPDX Document Creation Information section: https://spdx.github.io/spdx-spec/v2.3/document-creation-information/',
  },
)

export type DocumentOccurrence = Static<typeof DocumentOccurrenceSchema>

export const SbomReferenceIntotoPredicateSchema = Type.Object(
  {
    digest: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of algorithm to digest of the contents of the SBOM.',
      }),
    ),
    location: Type.Optional(Type.String({ description: 'The location of the SBOM.' })),
    mimeType: Type.Optional(Type.String({ description: 'The mime type of the SBOM.' })),
    referrerId: Type.Optional(
      Type.String({
        description: 'The person or system referring this predicate to the consumer.',
      }),
    ),
  },
  {
    ref: 'SbomReferenceIntotoPredicate',
    description: 'A predicate which describes the SBOM being referenced.',
  },
)

export type SbomReferenceIntotoPredicate = Static<typeof SbomReferenceIntotoPredicateSchema>

export const SubjectSchema = Type.Object(
  {
    digest: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Identifier to distinguish this artifact from others within the subject.',
      }),
    ),
  },
  {
    ref: 'Subject',
    description:
      'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
  },
)

export type Subject = Static<typeof SubjectSchema>

export const SbomReferenceIntotoPayloadSchema = Type.Object(
  {
    _type: Type.Optional(
      Type.String({ description: 'Identifier for the schema of the Statement.' }),
    ),
    predicate: Type.Optional(SbomReferenceIntotoPredicateSchema),
    predicateType: Type.Optional(
      Type.String({ description: 'URI identifying the type of the Predicate.' }),
    ),
    subject: Type.Optional(
      Type.Array(SubjectSchema, {
        description:
          'Set of software artifacts that the attestation applies to. Each element represents a single software artifact.',
      }),
    ),
  },
  {
    ref: 'SbomReferenceIntotoPayload',
    description:
      'The actual payload that contains the SBOM Reference data. The payload follows the intoto statement specification. See https://github.com/in-toto/attestation/blob/main/spec/v1.0/statement.md for more details.',
  },
)

export type SbomReferenceIntotoPayload = Static<typeof SbomReferenceIntotoPayloadSchema>

export const SBOMReferenceOccurrenceSchema = Type.Object(
  {
    payload: Type.Optional(SbomReferenceIntotoPayloadSchema),
    payloadType: Type.Optional(
      Type.String({
        description:
          "The kind of payload that SbomReferenceIntotoPayload takes. Since it's in the intoto format, this value is expected to be 'application/vnd.in-toto+json'.",
      }),
    ),
    signatures: Type.Optional(
      Type.Array(EnvelopeSignatureSchema, { description: 'The signatures over the payload.' }),
    ),
  },
  {
    ref: 'SBOMReferenceOccurrence',
    description:
      'The occurrence representing an SBOM reference as applied to a specific resource. The occurrence follows the DSSE specification. See https://github.com/secure-systems-lab/dsse/blob/master/envelope.md for more details.',
  },
)

export type SBOMReferenceOccurrence = Static<typeof SBOMReferenceOccurrenceSchema>

export const FileOccurrenceSchema = Type.Object(
  {
    attributions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field provides a place for the SPDX data creator to record, at the file level, acknowledgements that may be needed to be communicated in some contexts',
      }),
    ),
    comment: Type.Optional(
      Type.String({
        description:
          'This field provides a place for the SPDX file creator to record any general comments about the file',
      }),
    ),
    contributors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field provides a place for the SPDX file creator to record file contributors',
      }),
    ),
    copyright: Type.Optional(
      Type.String({
        description: 'Identify the copyright holder of the file, as well as any dates present',
      }),
    ),
    filesLicenseInfo: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field contains the license information actually found in the file, if any',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      }),
    ),
    licenseConcluded: Type.Optional(LicenseSchema),
    notice: Type.Optional(
      Type.String({
        description:
          'This field provides a place for the SPDX file creator to record license notices or other such related notices found in the file',
      }),
    ),
  },
  {
    ref: 'FileOccurrence',
    description:
      'FileOccurrence represents an SPDX File Information section: https://spdx.github.io/spdx-spec/4-file-information/',
  },
)

export type FileOccurrence = Static<typeof FileOccurrenceSchema>

export const PackageInfoOccurrenceSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'A place for the SPDX file creator to record any general comments about the package being described',
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description:
          'Provide the actual file name of the package, or path of the directory being treated as a package',
      }),
    ),
    homePage: Type.Optional(
      Type.String({
        description:
          "Output only. Provide a place for the SPDX file creator to record a web site that serves as the package's home page",
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Uniquely identify any element in an SPDX document which may be referenced by other elements',
      }),
    ),
    licenseConcluded: Type.Optional(LicenseSchema),
    packageType: Type.Optional(
      Type.String({
        description: 'Output only. The type of package: OS, MAVEN, GO, GO_STDLIB, etc.',
        readOnly: true,
      }),
    ),
    sourceInfo: Type.Optional(
      Type.String({
        description:
          'Provide a place for the SPDX file creator to record any relevant background information or additional comments about the origin of the package',
      }),
    ),
    summaryDescription: Type.Optional(
      Type.String({
        description: 'Output only. A short description of the package',
        readOnly: true,
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Output only. Identify the full name of the package as given by the Package Originator',
        readOnly: true,
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Output only. Identify the version of the package',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'PackageInfoOccurrence',
    description:
      'PackageInfoOccurrence represents an SPDX Package Information section: https://spdx.github.io/spdx-spec/3-package-information/',
  },
)

export type PackageInfoOccurrence = Static<typeof PackageInfoOccurrenceSchema>

export const RelationshipOccurrenceSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.String({
        description:
          'A place for the SPDX file creator to record any general comments about the relationship',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'Also referred to as SPDXRef-A The source SPDX element (file, package, etc)',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Also referred to as SPDXRef-B The target SPDC element (file, package, etc) In cases where there are "known unknowns", the use of the keyword NOASSERTION can be used The keywords NONE can be used to indicate that an SPDX element (package/file/snippet) has no other elements connected by some relationship to it',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELATIONSHIP_TYPE_UNSPECIFIED'),
          Type.Literal('DESCRIBES'),
          Type.Literal('DESCRIBED_BY'),
          Type.Literal('CONTAINS'),
          Type.Literal('CONTAINED_BY'),
          Type.Literal('DEPENDS_ON'),
          Type.Literal('DEPENDENCY_OF'),
          Type.Literal('DEPENDENCY_MANIFEST_OF'),
          Type.Literal('BUILD_DEPENDENCY_OF'),
          Type.Literal('DEV_DEPENDENCY_OF'),
          Type.Literal('OPTIONAL_DEPENDENCY_OF'),
          Type.Literal('PROVIDED_DEPENDENCY_OF'),
          Type.Literal('TEST_DEPENDENCY_OF'),
          Type.Literal('RUNTIME_DEPENDENCY_OF'),
          Type.Literal('EXAMPLE_OF'),
          Type.Literal('GENERATES'),
          Type.Literal('GENERATED_FROM'),
          Type.Literal('ANCESTOR_OF'),
          Type.Literal('DESCENDANT_OF'),
          Type.Literal('VARIANT_OF'),
          Type.Literal('DISTRIBUTION_ARTIFACT'),
          Type.Literal('PATCH_FOR'),
          Type.Literal('PATCH_APPLIED'),
          Type.Literal('COPY_OF'),
          Type.Literal('FILE_ADDED'),
          Type.Literal('FILE_DELETED'),
          Type.Literal('FILE_MODIFIED'),
          Type.Literal('EXPANDED_FROM_ARCHIVE'),
          Type.Literal('DYNAMIC_LINK'),
          Type.Literal('STATIC_LINK'),
          Type.Literal('DATA_FILE_OF'),
          Type.Literal('TEST_CASE_OF'),
          Type.Literal('BUILD_TOOL_OF'),
          Type.Literal('DEV_TOOL_OF'),
          Type.Literal('TEST_OF'),
          Type.Literal('TEST_TOOL_OF'),
          Type.Literal('DOCUMENTATION_OF'),
          Type.Literal('OPTIONAL_COMPONENT_OF'),
          Type.Literal('METAFILE_OF'),
          Type.Literal('PACKAGE_OF'),
          Type.Literal('AMENDS'),
          Type.Literal('PREREQUISITE_FOR'),
          Type.Literal('HAS_PREREQUISITE'),
          Type.Literal('OTHER'),
        ],
        {
          description:
            'Output only. The type of relationship between the source and target SPDX elements',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'RelationshipOccurrence',
    description:
      'RelationshipOccurrence represents an SPDX Relationship section: https://spdx.github.io/spdx-spec/7-relationships-between-SPDX-elements/',
  },
)

export type RelationshipOccurrence = Static<typeof RelationshipOccurrenceSchema>

export const PackageIssueSchema = Type.Object(
  {
    affectedLocation: Type.Optional(VulnerabilityLocationSchema),
    effectiveSeverity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('MINIMAL'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        {
          description:
            'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
          readOnly: true,
        },
      ),
    ),
    fixedLocation: Type.Optional(VulnerabilityLocationSchema),
    packageType: Type.Optional(
      Type.String({ description: 'The type of package (e.g. OS, MAVEN, GO).' }),
    ),
    severityName: Type.Optional(
      Type.String({
        description:
          'Deprecated, use Details.effective_severity instead The severity (e.g., distro assigned severity) for this vulnerability.',
      }),
    ),
  },
  {
    ref: 'PackageIssue',
    description:
      'This message wraps a location affected by a vulnerability and its associated fix (if one is available).',
  },
)

export type PackageIssue = Static<typeof PackageIssueSchema>

export const VexAssessmentSchema = Type.Object(
  {
    cve: Type.Optional(
      Type.String({
        description:
          'Holds the MITRE standard Common Vulnerabilities and Exposures (CVE) tracking number for the vulnerability.',
      }),
    ),
    impacts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contains information about the impact of this vulnerability, this will change with time.',
      }),
    ),
    justification: Type.Optional(JustificationSchema),
    noteName: Type.Optional(
      Type.String({
        description:
          'The VulnerabilityAssessment note from which this VexAssessment was generated. This will be of the form: `projects/[PROJECT_ID]/notes/[NOTE_ID]`.',
      }),
    ),
    relatedUris: Type.Optional(
      Type.Array(RelatedUrlSchema, {
        description:
          'Holds a list of references associated with this vulnerability item and assessment.',
      }),
    ),
    remediations: Type.Optional(
      Type.Array(RemediationSchema, {
        description: 'Specifies details on how to handle (and presumably, fix) a vulnerability.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('AFFECTED'),
          Type.Literal('NOT_AFFECTED'),
          Type.Literal('FIXED'),
          Type.Literal('UNDER_INVESTIGATION'),
        ],
        { description: 'Provides the state of this Vulnerability assessment.' },
      ),
    ),
  },
  {
    ref: 'VexAssessment',
    description:
      'VexAssessment provides all publisher provided Vex information that is related to this vulnerability.',
  },
)

export type VexAssessment = Static<typeof VexAssessmentSchema>

export const GrafeasV1beta1VulnerabilityDetailsSchema = Type.Object(
  {
    cvssScore: Type.Optional(
      Type.Number({
        description:
          'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0-10 where 0 indicates low severity and 10 indicates high severity.',
      }),
    ),
    cvssV2: Type.Optional(CVSSSchema),
    cvssV3: Type.Optional(CVSSSchema),
    cvssVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('CVSS_VERSION_UNSPECIFIED'),
          Type.Literal('CVSS_VERSION_2'),
          Type.Literal('CVSS_VERSION_3'),
        ],
        { description: 'Output only. CVSS version used to populate cvss_score and severity.' },
      ),
    ),
    effectiveSeverity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('MINIMAL'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        {
          description:
            'The distro assigned severity for this vulnerability when it is available, and note provider assigned severity when distro has not yet assigned a severity for this vulnerability. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
        },
      ),
    ),
    longDescription: Type.Optional(
      Type.String({ description: 'Output only. A detailed description of this vulnerability.' }),
    ),
    packageIssue: Type.Optional(
      Type.Array(PackageIssueSchema, {
        description:
          'Required. The set of affected locations and their fixes (if available) within the associated resource.',
      }),
    ),
    relatedUrls: Type.Optional(
      Type.Array(RelatedUrlSchema, {
        description: 'Output only. URLs related to this vulnerability.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('MINIMAL'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        { description: 'Output only. The note provider assigned Severity of the vulnerability.' },
      ),
    ),
    shortDescription: Type.Optional(
      Type.String({
        description: 'Output only. A one sentence description of this vulnerability.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of package; whether native or non native(ruby gems, node.js packages etc)',
      }),
    ),
    vexAssessment: Type.Optional(VexAssessmentSchema),
  },
  {
    ref: 'GrafeasV1beta1VulnerabilityDetails',
    description: 'Details of a vulnerability Occurrence.',
  },
)

export type GrafeasV1beta1VulnerabilityDetails = Static<
  typeof GrafeasV1beta1VulnerabilityDetailsSchema
>

export const OccurrenceSchema = Type.Object(
  {
    attestation: Type.Optional(DetailsSchema),
    build: Type.Optional(GrafeasV1beta1BuildDetailsSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this occurrence was created.' }),
    ),
    deployment: Type.Optional(GrafeasV1beta1DeploymentDetailsSchema),
    derivedImage: Type.Optional(GrafeasV1beta1ImageDetailsSchema),
    discovered: Type.Optional(GrafeasV1beta1DiscoveryDetailsSchema),
    envelope: Type.Optional(EnvelopeSchema),
    installation: Type.Optional(GrafeasV1beta1PackageDetailsSchema),
    intoto: Type.Optional(GrafeasV1beta1IntotoDetailsSchema),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOTE_KIND_UNSPECIFIED'),
          Type.Literal('VULNERABILITY'),
          Type.Literal('BUILD'),
          Type.Literal('IMAGE'),
          Type.Literal('PACKAGE'),
          Type.Literal('DEPLOYMENT'),
          Type.Literal('DISCOVERY'),
          Type.Literal('ATTESTATION'),
          Type.Literal('INTOTO'),
          Type.Literal('SBOM'),
          Type.Literal('SPDX_PACKAGE'),
          Type.Literal('SPDX_FILE'),
          Type.Literal('SPDX_RELATIONSHIP'),
          Type.Literal('VULNERABILITY_ASSESSMENT'),
          Type.Literal('SBOM_REFERENCE'),
        ],
        {
          description:
            'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
      }),
    ),
    noteName: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
      }),
    ),
    remediation: Type.Optional(
      Type.String({
        description: 'A description of actions that can be taken to remedy the note.',
      }),
    ),
    resource: Type.Optional(ResourceSchema),
    sbom: Type.Optional(DocumentOccurrenceSchema),
    sbomReference: Type.Optional(SBOMReferenceOccurrenceSchema),
    spdxFile: Type.Optional(FileOccurrenceSchema),
    spdxPackage: Type.Optional(PackageInfoOccurrenceSchema),
    spdxRelationship: Type.Optional(RelationshipOccurrenceSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time this occurrence was last updated.' }),
    ),
    vulnerability: Type.Optional(GrafeasV1beta1VulnerabilityDetailsSchema),
  },
  {
    ref: 'Occurrence',
    description: 'An instance of an analysis type that has been found on a resource.',
  },
)

export type Occurrence = Static<typeof OccurrenceSchema>

export const BatchCreateOccurrencesRequestSchema = Type.Object(
  {
    occurrences: Type.Optional(
      Type.Array(OccurrenceSchema, {
        description: 'Required. The occurrences to create. Max allowed length is 1000.',
      }),
    ),
  },
  { ref: 'BatchCreateOccurrencesRequest', description: 'Request to create occurrences in batch.' },
)

export type BatchCreateOccurrencesRequest = Static<typeof BatchCreateOccurrencesRequestSchema>

export const BatchCreateOccurrencesResponseSchema = Type.Object(
  {
    occurrences: Type.Optional(
      Type.Array(OccurrenceSchema, { description: 'The occurrences that were created.' }),
    ),
  },
  {
    ref: 'BatchCreateOccurrencesResponse',
    description: 'Response for creating occurrences in batch.',
  },
)

export type BatchCreateOccurrencesResponse = Static<typeof BatchCreateOccurrencesResponseSchema>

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

export const TimeSpanSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End of time span.' })),
    startTime: Type.Optional(Type.String({ description: 'Start of time span.' })),
  },
  { ref: 'TimeSpan', description: 'Start and end times for a build execution phase. Next ID: 3' },
)

export type TimeSpan = Static<typeof TimeSpanSchema>

export const VolumeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    ref: 'Volume',
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution. Next ID: 3',
  },
)

export type Volume = Static<typeof VolumeSchema>

export const BuildStepSchema = Type.Object(
  {
    allowExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: Type.Optional(
      Type.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: Type.Optional(
      Type.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: Type.Optional(
      Type.Integer({ description: 'Output only. Return code from running the step.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: Type.Optional(TimeSpanSchema),
    script: Type.Optional(
      Type.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('QUEUING'),
          Type.Literal('QUEUED'),
          Type.Literal('WORKING'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('TIMEOUT'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
        },
      ),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: Type.Optional(TimeSpanSchema),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  { ref: 'BuildStep', description: 'A step in the build pipeline. Next ID: 20' },
)

export type BuildStep = Static<typeof BuildStepSchema>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema = Type.Object(
  {
    approvalRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not approval is needed. If this is set on a build, it will become pending when created, and will need to be explicitly approved to start.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig',
    description: 'ApprovalConfig describes configuration for manual approval of a build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfig = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema = Type.Object(
  {
    approvalTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the approval decision was made.',
        readOnly: true,
      }),
    ),
    approverAccount: Type.Optional(
      Type.String({
        description:
          'Output only. Email of the user that called the ApproveBuild API to approve or reject a build at the time that the API was called.',
        readOnly: true,
      }),
    ),
    comment: Type.Optional(
      Type.String({
        description: 'Optional. An optional comment for this manual approval result.',
      }),
    ),
    decision: Type.Optional(
      Type.Union(
        [Type.Literal('DECISION_UNSPECIFIED'), Type.Literal('APPROVED'), Type.Literal('REJECTED')],
        { description: 'Required. The decision of this manual approval.' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Optional. An optional URL tied to this manual approval result. This field is essentially the same as comment, except that it will be rendered by the UI differently. An example use case is a link to an external job that approved this Build.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult',
    description:
      'ApprovalResult describes the decision and associated metadata of a manual approval of a build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResult = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema = Type.Object(
  {
    artifactId: Type.Optional(
      Type.String({
        description:
          'Maven `artifactId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    groupId: Type.Optional(
      Type.String({
        description: 'Maven `groupId` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Path to an artifact in the build's workspace to be uploaded to Artifact Registry. This can be either an absolute path, e.g. /workspace/my-app/target/my-app-1.0.SNAPSHOT.jar or a relative path from /workspace, e.g. my-app/target/my-app-1.0.SNAPSHOT.jar.",
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-maven.pkg.dev/$PROJECT/$REPOSITORY" Artifact in the workspace specified by path will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Maven `version` value used when uploading the artifact to Artifact Registry.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact',
    description:
      'A Maven artifact to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifact = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema = Type.Object(
  {
    packagePath: Type.Optional(
      Type.String({ description: 'Path to the package.json. e.g. workspace/path/to/package' }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-npm.pkg.dev/$PROJECT/$REPOSITORY" Npm package in the workspace specified by path will be zipped and uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage',
    description:
      'Npm package to upload to Artifact Registry upon successful completion of all build steps.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackage = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'End of time span.' })),
    startTime: Type.Optional(Type.String({ description: 'Start of time span.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan',
    description: 'Start and end times for a build execution phase.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpan = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema =
  Type.Object(
    {
      location: Type.Optional(
        Type.String({
          description:
            'Cloud Storage bucket and optional object path, in the form "gs://bucket/path/to/somewhere/". (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Files in the workspace matching any path pattern will be uploaded to Cloud Storage with this location as a prefix.',
        }),
      ),
      paths: Type.Optional(
        Type.Array(Type.String(), {
          description: "Path globs used to match files in the build's workspace.",
        }),
      ),
      timing: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    },
    {
      ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects',
      description:
        'Files in the workspace to upload to Cloud Storage upon successful completion of all build steps.',
    },
  )

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjects = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema = Type.Object(
  {
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Path globs used to match files in the build's workspace. For Python/ Twine, this is usually `dist/*`, and sometimes additionally an `.asc` file.",
      }),
    ),
    repository: Type.Optional(
      Type.String({
        description:
          'Artifact Registry repository, in the form "https://$REGION-python.pkg.dev/$PROJECT/$REPOSITORY" Files in the workspace matching any path pattern will be uploaded to Artifact Registry with this location as a prefix.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage',
    description:
      'Python package to upload to Artifact Registry upon successful completion of all build steps. A package can encapsulate multiple objects to be uploaded to a single repository.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackage = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema = Type.Object(
  {
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images will be pushed using the builder service account's credentials. The digests of the pushed images will be stored in the Build resource's results field. If any of the images fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    mavenArtifacts: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsMavenArtifactSchema, {
        description:
          "A list of Maven artifacts to be uploaded to Artifact Registry upon successful completion of all build steps. Artifacts in the workspace matching specified paths globs will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any artifacts fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    npmPackages: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsNpmPackageSchema, {
        description:
          "A list of npm packages to be uploaded to Artifact Registry upon successful completion of all build steps. Npm packages in the specified paths will be uploaded to the specified Artifact Registry repository using the builder service account's credentials. If any packages fail to be pushed, the build is marked FAILURE.",
      }),
    ),
    objects: Type.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsArtifactObjectsSchema,
    ),
    pythonPackages: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsPythonPackageSchema, {
        description:
          'A list of Python packages to be uploaded to Artifact Registry upon successful completion of all build steps. The build service account credentials will be used to perform the upload. If any objects fail to be pushed, the build is marked FAILURE.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts',
    description:
      'Artifacts produced by a build that should be uploaded upon successful completion of all build steps.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Artifacts = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema = Type.Object(
  {
    config: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalConfigSchema),
    result: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ApprovalResultSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
          Type.Literal('CANCELLED'),
        ],
        { description: "Output only. The state of this build's approval.", readOnly: true },
      ),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval',
    description: "BuildApproval describes a build's approval configuration, state, and result.",
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApproval = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema = Type.Object(
  {
    envMap: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Resource name of Cloud KMS crypto key to decrypt the encrypted value. In format: projects/*/locations/*/keyRings/*/cryptoKeys/*',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret',
    description:
      'Pairs a set of secret environment variables mapped to encrypted values with the Cloud KMS key to use to decrypt the value.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecret = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema = Type.Object(
  {
    env: Type.Optional(
      Type.String({
        description:
          "Environment variable name to associate with the secret. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step.",
      }),
    ),
    versionName: Type.Optional(
      Type.String({
        description:
          'Resource name of the SecretVersion. In format: projects/*/secrets/*/versions/*',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret',
    description: 'Pairs a secret environment variable with a SecretVersion in Secret Manager.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecret = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema = Type.Object(
  {
    inline: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1InlineSecretSchema, {
        description:
          'Secrets encrypted with KMS key and the associated secret environment variable.',
      }),
    ),
    secretManager: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretManagerSecretSchema, {
        description: 'Secrets in Secret Manager and associated secret environment variable.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets',
    description: 'Secrets and secret environment variables.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secrets = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Explains the failure issue in more detail using hard-coded text.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('FAILURE_TYPE_UNSPECIFIED'),
          Type.Literal('PUSH_FAILED'),
          Type.Literal('PUSH_IMAGE_NOT_FOUND'),
          Type.Literal('PUSH_NOT_AUTHORIZED'),
          Type.Literal('LOGGING_FAILURE'),
          Type.Literal('USER_BUILD_STEP'),
          Type.Literal('FETCH_SOURCE_FAILED'),
        ],
        { description: 'The name of the failure.' },
      ),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo',
    description: 'A fatal problem encountered during the execution of the build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfo = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The `WorkerPool` resource to execute the build on. You must have `cloudbuild.workerpools.use` on the project hosting the WorkerPool. Format projects/{project}/locations/{location}/workerPools/{workerPoolId}',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption',
    description:
      'Details about how a build should be executed on a `WorkerPool`. See [running builds in a private pool](https://cloud.google.com/build/docs/private-pools/run-builds-in-private-pool) for more information.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOption = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name of the volume to mount. Volume names must be unique per build step and must be valid names for Docker volumes. Each named volume must be used by at least two build steps.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Path at which to mount the volume. Paths must be absolute and cannot conflict with other volume paths on the same build step or with certain reserved volume paths.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Volume',
    description:
      'Volume describes a Docker container volume which is mounted into build steps in order to persist files across build step execution.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Volume = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema = Type.Object(
  {
    defaultLogsBucketBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEFAULT_LOGS_BUCKET_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('REGIONAL_USER_OWNED_BUCKET'),
        ],
        { description: 'Optional. Option to specify how default logs buckets are setup.' },
      ),
    ),
    diskSizeGb: Type.Optional(
      Type.String({
        description:
          'Requested disk size for the VM that runs the build. Note that this is *NOT* "disk free"; some of the space will be used by the operating system and build utilities. Also note that this is the minimum disk size that will be allocated for the build -- the build may run with a larger disk than requested. At present, the maximum disk size is 2000GB; builds that request more than the maximum are rejected with an error.',
      }),
    ),
    dynamicSubstitutions: Type.Optional(
      Type.Boolean({
        description:
          'Option to specify whether or not to apply bash style string operations to the substitutions. NOTE: this is always enabled for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of global environment variable definitions that will exist for all build steps in this build. If a variable is defined in both globally and in a build step, the variable will use the build step value. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    logStreamingOption: Type.Optional(
      Type.Union(
        [Type.Literal('STREAM_DEFAULT'), Type.Literal('STREAM_ON'), Type.Literal('STREAM_OFF')],
        { description: 'Option to define build log streaming behavior to Google Cloud Storage.' },
      ),
    ),
    logging: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGGING_UNSPECIFIED'),
          Type.Literal('LEGACY'),
          Type.Literal('GCS_ONLY'),
          Type.Literal('STACKDRIVER_ONLY'),
          Type.Literal('CLOUD_LOGGING_ONLY'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'Option to specify the logging mode, which determines if and where build logs are stored.',
        },
      ),
    ),
    machineType: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNSPECIFIED'),
          Type.Literal('N1_HIGHCPU_8'),
          Type.Literal('N1_HIGHCPU_32'),
          Type.Literal('E2_HIGHCPU_8'),
          Type.Literal('E2_HIGHCPU_32'),
        ],
        { description: 'Compute Engine machine type on which to run the build.' },
      ),
    ),
    pool: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsPoolOptionSchema),
    requestedVerifyOption: Type.Optional(
      Type.Union([Type.Literal('NOT_VERIFIED'), Type.Literal('VERIFIED')], {
        description: 'Requested verifiability options.',
      }),
    ),
    secretEnv: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of global environment variables, which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`. These variables will be available to all build steps in this build.",
      }),
    ),
    sourceProvenanceHash: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NONE'),
          Type.Literal('SHA256'),
          Type.Literal('MD5'),
          Type.Literal('SHA512'),
        ]),
        { description: 'Requested hash for SourceProvenance.' },
      ),
    ),
    substitutionOption: Type.Optional(
      Type.Union([Type.Literal('MUST_MATCH'), Type.Literal('ALLOW_LOOSE')], {
        description:
          'Option to specify behavior when there is an error in the substitution checks. NOTE: this is always set to ALLOW_LOOSE for triggered builds and cannot be overridden in the build configuration file.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema, {
        description:
          'Global list of volumes to mount for ALL build steps Each volume is created as an empty volume prior to starting the build process. Upon completion of the build, volumes and their contents are discarded. Global volume names and paths cannot conflict with the volumes defined a build step. Using a global volume in a build with only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    workerPool: Type.Optional(
      Type.String({ description: 'This field deprecated; please use `pool.name` instead.' }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions',
    description: 'Optional arguments to enable specific features of builds.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptions = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema = Type.Object(
  {
    digest: Type.Optional(Type.String({ description: 'Docker Registry 2.0 digest.' })),
    name: Type.Optional(
      Type.String({
        description:
          'Name used to push the container image to Google Container Registry, as presented to `docker push`.',
      }),
    ),
    pushTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage',
    description: 'An image built by the pipeline.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImage = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union(
        [Type.Literal('NONE'), Type.Literal('SHA256'), Type.Literal('MD5'), Type.Literal('SHA512')],
        { description: 'The type of hash that was performed.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The hash value.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Hash',
    description: 'Container message for hash values.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Hash = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema = Type.Object(
  {
    fileHash: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1HashSchema, {
        description: 'Collection of file hashes.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes',
    description:
      'Container message for hashes of byte content of files, used in SourceProvenance messages to verify integrity of source input to the build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashes = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema = Type.Object(
  {
    fileHashes: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: Type.Optional(Type.String({ description: 'URI of the uploaded artifact.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact',
    description: 'A Maven artifact uploaded using the MavenArtifact directive.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifact = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema = Type.Object(
  {
    fileHashes: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: Type.Optional(Type.String({ description: 'URI of the uploaded npm package.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage',
    description: 'An npm package uploaded to Artifact Registry using the NpmPackage directive.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackage = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema = Type.Object(
  {
    fileHashes: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema),
    pushTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    uri: Type.Optional(Type.String({ description: 'URI of the uploaded artifact.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage',
    description: 'Artifact uploaded using the PythonPackage directive.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackage = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema = Type.Object(
  {
    artifactManifest: Type.Optional(
      Type.String({
        description:
          'Path to the artifact manifest for non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    artifactTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    buildStepImages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of build step digests, in the order corresponding to build step indices.',
      }),
    ),
    buildStepOutputs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of build step outputs, produced by builder images, in the order corresponding to build step indices. [Cloud Builders](https://cloud.google.com/cloud-build/docs/cloud-builders) can produce this output by writing to `$BUILDER_OUTPUT/output`. Only the first 4KB of data is stored.',
      }),
    ),
    images: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuiltImageSchema, {
        description: 'Container images that were built as a part of the build.',
      }),
    ),
    mavenArtifacts: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedMavenArtifactSchema, {
        description: 'Maven artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    npmPackages: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedNpmPackageSchema, {
        description: 'Npm packages uploaded to Artifact Registry at the end of the build.',
      }),
    ),
    numArtifacts: Type.Optional(
      Type.String({
        description:
          'Number of non-container artifacts uploaded to Cloud Storage. Only populated when artifacts are uploaded to Cloud Storage.',
      }),
    ),
    pythonPackages: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1UploadedPythonPackageSchema, {
        description: 'Python artifacts uploaded to Artifact Registry at the end of the build.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Results',
    description: 'Artifacts created by the build pipeline.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Results = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({ description: 'Cloud KMS key name to use to decrypt these envs.' }),
    ),
    secretEnv: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of environment variable name to its encrypted value. Secret environment variables must be unique across all of a build's secrets, and must be used by at least one build step. Values can be at most 64 KB in size. There can be at most 100 secret values across all of a build's secrets.",
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Secret',
    description:
      'Pairs a set of secret environment variables containing encrypted values with the Cloud KMS key to use to decrypt the value. Note: Use `kmsKeyName` with `available_secrets` instead of using `kmsKeyName` with `secret`. For instructions see: https://cloud.google.com/cloud-build/docs/securing-builds/use-encrypted-credentials.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Secret = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema = Type.Object(
  {
    dir: Type.Optional(
      Type.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    revision: Type.Optional(
      Type.String({
        description:
          'The revision to fetch from the Git repository such as a branch, a tag, a commit SHA, or any Git ref. Cloud Build uses `git fetch` to fetch the revision from the Git repository; therefore make sure that the string you provide for `revision` is parsable by the command. For information on string values accepted by `git fetch`, see https://git-scm.com/docs/gitrevisions#_specifying_revisions. For information on `git fetch`, see https://git-scm.com/docs/git-fetch.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Location of the Git repo to build. This will be used as a `git remote`, see https://git-scm.com/docs/git-remote.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource',
    description: 'Location of the source in any accessible Git repository.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1GitSource = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.String({
        description:
          'Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
    commitSha: Type.Optional(Type.String({ description: 'Explicit commit SHA to build.' })),
    dir: Type.Optional(
      Type.String({
        description:
          "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution.",
      }),
    ),
    invertRegex: Type.Optional(
      Type.Boolean({
        description:
          'Only trigger a build if the revision regex does NOT match the revision regex.',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.',
      }),
    ),
    repoName: Type.Optional(Type.String({ description: 'Name of the Cloud Source Repository.' })),
    substitutions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Substitutions to use in a triggered build. Should only be used with RunBuildTrigger',
      }),
    ),
    tagName: Type.Optional(
      Type.String({
        description:
          'Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource',
    description: 'Location of the source in a Google Cloud Source Repository.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSource = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage object containing the source. This object must be a zipped (`.zip`) or gzipped archive file (`.tar.gz`) containing source to build.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource',
    description: 'Location of the source in an archive file in Google Cloud Storage.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSource = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket containing the source manifest (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).',
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.',
      }),
    ),
    object: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage object containing the source manifest. This object must be a JSON file.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest',
    description:
      'Location of the source manifest in Google Cloud Storage. This feature is in Preview; see description [here](https://github.com/GoogleCloudPlatform/cloud-builders/tree/master/gcs-fetcher).',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifest = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema = Type.Object(
  {
    gitSource: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1GitSourceSchema),
    repoSource: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema),
    storageSource: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema),
    storageSourceManifest: Type.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Source',
    description: 'Location of the source in a supported storage service.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Source = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema = Type.Object(
  {
    fileHashes: Type.Optional(
      Type.Record(Type.String(), ContaineranalysisGoogleDevtoolsCloudbuildV1FileHashesSchema, {
        description:
          'Output only. Hash(es) of the build source, which can be used to verify that the original source integrity was maintained in the build. Note that `FileHashes` will only be populated if `BuildOptions` has requested a `SourceProvenanceHash`. The keys to this map are file paths used as build source and the values contain the hash values for those files. If the build source came in a single package such as a gzipped tarfile (`.tar.gz`), the `FileHash` will be for the single path to that file.',
        readOnly: true,
      }),
    ),
    resolvedRepoSource: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1RepoSourceSchema),
    resolvedStorageSource: Type.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceSchema,
    ),
    resolvedStorageSourceManifest: Type.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1StorageSourceManifestSchema,
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance',
    description:
      'Provenance of the source. Ways to find the original source, or verify that some source was used for this build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenance = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema = Type.Object(
  {
    allowExitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Allow this build step to fail without failing the entire build if and only if the exit code is one of the specified codes. If allow_failure is also specified, this field will take precedence.',
      }),
    ),
    allowFailure: Type.Optional(
      Type.Boolean({
        description:
          'Allow this build step to fail without failing the entire build. If false, the entire build will fail if this step fails. Otherwise, the build will succeed, but this step will still have a failure status. Error information will be reported in the failure_detail field.',
      }),
    ),
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of arguments that will be presented to the step when it is started. If the image used to run the step's container has an entrypoint, the `args` are used as arguments to that entrypoint. If the image does not define an entrypoint, the first element in args is used as the entrypoint, and the remainder will be used as arguments.",
      }),
    ),
    dir: Type.Optional(
      Type.String({
        description:
          "Working directory to use when running this step's container. If this value is a relative path, it is relative to the build's working directory. If this value is absolute, it may be outside the build's working directory, in which case the contents of the path may not be persisted across build step executions, unless a `volume` for that path is specified. If the build specifies a `RepoSource` with `dir` and a step with a `dir`, which specifies an absolute path, the `RepoSource` `dir` is ignored for the step's execution.",
      }),
    ),
    entrypoint: Type.Optional(
      Type.String({
        description:
          "Entrypoint to be used instead of the build step image's default entrypoint. If unset, the image's default entrypoint is used.",
      }),
    ),
    env: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of environment variable definitions to be used when running a step. The elements are of the form "KEY=VALUE" for the environment variable "KEY" being given the value "VALUE".',
      }),
    ),
    exitCode: Type.Optional(
      Type.Integer({
        description: 'Output only. Return code from running the step.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier for this build step, used in `wait_for` to reference this build step as a dependency.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The name of the container image that will run this particular build step. If the image is available in the host's Docker daemon's cache, it will be run directly. If not, the host will attempt to pull the image first, using the builder service account's credentials if necessary. The Docker daemon's cache will already have the latest versions of all of the officially supported build steps ([https://github.com/GoogleCloudPlatform/cloud-builders](https://github.com/GoogleCloudPlatform/cloud-builders)). The Docker daemon will also have cached many of the layers for some popular images, like \"ubuntu\", \"debian\", but they will be refreshed at the time you attempt to use them. If you built an image in a previous build step, it will be stored in the host's Docker daemon's cache and is available to use as the name for a later build step.",
      }),
    ),
    pullTiming: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    script: Type.Optional(
      Type.String({
        description:
          'A shell script to be executed in the step. When script is provided, the user cannot specify the entrypoint or args.',
      }),
    ),
    secretEnv: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of environment variables which are encrypted using a Cloud Key Management Service crypto key. These values must be specified in the build's `Secret`.",
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('QUEUED'),
          Type.Literal('WORKING'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('TIMEOUT'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        {
          description:
            'Output only. Status of the build step. At this time, build step status is only updated on build completion; step status is not updated in real-time as the build progresses.',
          readOnly: true,
        },
      ),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Time limit for executing this build step. If not defined, the step has no time limit and will be allowed to continue to run until either it completes or the build itself times out.',
      }),
    ),
    timing: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema),
    volumes: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1VolumeSchema, {
        description:
          'List of volumes to mount into the build step. Each volume is created as an empty volume prior to execution of the build step. Upon completion of the build, volumes and their contents are discarded. Using a named volume in only one step is not valid as it is indicative of a build request with an incorrect configuration.',
      }),
    ),
    waitFor: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The ID(s) of the step(s) that this build step depends on. This build step will not start until all the build steps in `wait_for` have completed successfully. If `wait_for` is empty, this build step will start when all previous build steps in the `Build.Steps` list have completed successfully.',
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep',
    description: 'A step in the build pipeline.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStep = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema = Type.Object(
  {
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIORITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ALERT'),
        ],
        { description: 'The priority for this warning.' },
      ),
    ),
    text: Type.Optional(Type.String({ description: 'Explanation of the warning generated.' })),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning',
    description: 'A non-fatal problem encountered during the execution of the build.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarning = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema
>

export const ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema = Type.Object(
  {
    approval: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildApprovalSchema),
    artifacts: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ArtifactsSchema),
    availableSecrets: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretsSchema),
    buildTriggerId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of the `BuildTrigger` that triggered this build, if it was triggered automatically.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the request to create the build was received.',
        readOnly: true,
      }),
    ),
    failureInfo: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildFailureInfoSchema),
    finishTime: Type.Optional(
      Type.String({
        description:
          "Output only. Time at which execution of the build was finished. The difference between finish_time and start_time is the duration of the build's execution.",
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Output only. Unique identifier of the build.', readOnly: true }),
    ),
    images: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of images to be pushed upon the successful completion of all build steps. The images are pushed using the builder service account's credentials. The digests of the pushed images will be stored in the `Build` resource's results field. If any of the images fail to be pushed, the build status is marked `FAILURE`.",
      }),
    ),
    logUrl: Type.Optional(
      Type.String({
        description: 'Output only. URL to logs for this build in Google Cloud Console.',
        readOnly: true,
      }),
    ),
    logsBucket: Type.Optional(
      Type.String({
        description:
          'Google Cloud Storage bucket where logs should be written (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)). Logs file names will be of the format `${logs_bucket}/log-${build_id}.txt`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The 'Build' name with format: `projects/{project}/locations/{location}/builds/{build}`, where {build} is a unique identifier generated by the service.",
        readOnly: true,
      }),
    ),
    options: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildOptionsSchema),
    projectId: Type.Optional(
      Type.String({ description: 'Output only. ID of the project.', readOnly: true }),
    ),
    queueTtl: Type.Optional(
      Type.String({
        description:
          'TTL in queue for this build. If provided and the build is enqueued longer than this value, the build will expire and the build status will be `EXPIRED`. The TTL starts ticking from create_time.',
      }),
    ),
    results: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1ResultsSchema),
    secrets: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1SecretSchema, {
        description:
          'Secrets to decrypt using Cloud Key Management Service. Note: Secret Manager is the recommended technique for managing sensitive data with Cloud Build. Use `available_secrets` to configure builds to access secrets from Secret Manager. For instructions, see: https://cloud.google.com/cloud-build/docs/securing-builds/use-secrets',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'IAM service account whose credentials will be used at build runtime. Must be of the format `projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}`. ACCOUNT can be email address or uniqueId of the service account. ',
      }),
    ),
    source: Type.Optional(ContaineranalysisGoogleDevtoolsCloudbuildV1SourceSchema),
    sourceProvenance: Type.Optional(
      ContaineranalysisGoogleDevtoolsCloudbuildV1SourceProvenanceSchema,
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which execution of the build was started.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNKNOWN'),
          Type.Literal('PENDING'),
          Type.Literal('QUEUED'),
          Type.Literal('WORKING'),
          Type.Literal('SUCCESS'),
          Type.Literal('FAILURE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('TIMEOUT'),
          Type.Literal('CANCELLED'),
          Type.Literal('EXPIRED'),
        ],
        { description: 'Output only. Status of the build.', readOnly: true },
      ),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Customer-readable message about the current status.',
        readOnly: true,
      }),
    ),
    steps: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildStepSchema, {
        description: 'Required. The operations to be performed on the workspace.',
      }),
    ),
    substitutions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Substitutions data for `Build` resource.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags for annotation of a `Build`. These are not docker tags.',
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Amount of time that this build should be allowed to run, to second granularity. If this amount of time elapses, work on the build will cease and the build status will be `TIMEOUT`. `timeout` starts ticking from `startTime`. Default time is 60 minutes.',
      }),
    ),
    timing: Type.Optional(
      Type.Record(Type.String(), ContaineranalysisGoogleDevtoolsCloudbuildV1TimeSpanSchema, {
        description:
          'Output only. Stores timing information for phases of the build. Valid keys are: * BUILD: time to execute all build steps. * PUSH: time to push all artifacts including docker images and non docker artifacts. * FETCHSOURCE: time to fetch source. * SETUPBUILD: time to set up build. If the build does not specify source or images, these keys will not be included.',
        readOnly: true,
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ContaineranalysisGoogleDevtoolsCloudbuildV1BuildWarningSchema, {
        description:
          'Output only. Non-fatal problems encountered during the execution of the build.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ContaineranalysisGoogleDevtoolsCloudbuildV1Build',
    description:
      'A build resource in the Cloud Build API. At a high level, a `Build` describes where to find source code, how to build it (for example, the builder image to run on the source), and where to store the built artifacts. Fields can include the following variables, which will be expanded when the build is created: - $PROJECT_ID: the project ID of the build. - $PROJECT_NUMBER: the project number of the build. - $LOCATION: the location/region of the build. - $BUILD_ID: the autogenerated ID of the build. - $REPO_NAME: the source repository name specified by RepoSource. - $BRANCH_NAME: the branch name specified by RepoSource. - $TAG_NAME: the tag name specified by RepoSource. - $REVISION_ID or $COMMIT_SHA: the commit SHA specified by RepoSource or resolved from the specified branch or tag. - $SHORT_SHA: first 7 characters of $REVISION_ID or $COMMIT_SHA.',
  },
)

export type ContaineranalysisGoogleDevtoolsCloudbuildV1Build = Static<
  typeof ContaineranalysisGoogleDevtoolsCloudbuildV1BuildSchema
>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FixableTotalByDigestSchema = Type.Object(
  {
    fixableCount: Type.Optional(
      Type.String({
        description: 'The number of fixable vulnerabilities associated with this resource.',
      }),
    ),
    resource: Type.Optional(ResourceSchema),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('MINIMAL'),
          Type.Literal('LOW'),
          Type.Literal('MEDIUM'),
          Type.Literal('HIGH'),
          Type.Literal('CRITICAL'),
        ],
        {
          description:
            'The severity for this count. SEVERITY_UNSPECIFIED indicates total across all severities.',
        },
      ),
    ),
    totalCount: Type.Optional(
      Type.String({
        description: 'The total number of vulnerabilities associated with this resource.',
      }),
    ),
  },
  {
    ref: 'FixableTotalByDigest',
    description: 'Per resource and severity counts of fixable and total vulnerabilities.',
  },
)

export type FixableTotalByDigest = Static<typeof FixableTotalByDigestSchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this operation was created.' }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time that this operation was marked completed or failed.',
      }),
    ),
  },
  {
    ref: 'GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata',
    description:
      'Metadata for all operations used and required for all operations that created by Container Analysis Providers',
  },
)

export type GoogleDevtoolsContaineranalysisV1alpha1OperationMetadata = Static<
  typeof GoogleDevtoolsContaineranalysisV1alpha1OperationMetadataSchema
>

export const ListNoteOccurrencesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to provide to skip to a particular spot in the list.' }),
    ),
    occurrences: Type.Optional(
      Type.Array(OccurrenceSchema, {
        description: 'The occurrences attached to the specified note.',
      }),
    ),
  },
  {
    ref: 'ListNoteOccurrencesResponse',
    description: 'Response for listing occurrences for a note.',
  },
)

export type ListNoteOccurrencesResponse = Static<typeof ListNoteOccurrencesResponseSchema>

export const ListNotesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      }),
    ),
    notes: Type.Optional(Type.Array(NoteSchema, { description: 'The notes requested.' })),
  },
  { ref: 'ListNotesResponse', description: 'Response for listing notes.' },
)

export type ListNotesResponse = Static<typeof ListNotesResponseSchema>

export const ListOccurrencesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The next pagination token in the list response. It should be used as `page_token` for the following request. An empty value means no more results.',
      }),
    ),
    occurrences: Type.Optional(
      Type.Array(OccurrenceSchema, { description: 'The occurrences requested.' }),
    ),
  },
  { ref: 'ListOccurrencesResponse', description: 'Response for listing occurrences.' },
)

export type ListOccurrencesResponse = Static<typeof ListOccurrencesResponseSchema>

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

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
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

export const VulnerabilityOccurrencesSummarySchema = Type.Object(
  {
    counts: Type.Optional(
      Type.Array(FixableTotalByDigestSchema, {
        description: 'A listing by resource of the number of fixable and total vulnerabilities.',
      }),
    ),
  },
  {
    ref: 'VulnerabilityOccurrencesSummary',
    description:
      'A summary of how many vulnerability occurrences there are per resource and severity type.',
  },
)

export type VulnerabilityOccurrencesSummary = Static<typeof VulnerabilityOccurrencesSummarySchema>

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
