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

export const AnalyzePackagesMetadataSchema = type({
  'createTime?': type('string').describe('When the scan was created.'),
  'resourceUri?': type('string').describe('The resource URI of the container image being scanned.'),
}).describe('AnalyzePackagesMetadata contains metadata for an active scan of a container image.')

export type AnalyzePackagesMetadata = typeof AnalyzePackagesMetadataSchema.infer

export const AnalyzePackagesMetadataV1Schema = type({
  'createTime?': type('string').describe('When the scan was created.'),
  'resourceUri?': type('string').describe('The resource URI of the container image being scanned.'),
}).describe('AnalyzePackagesMetadata contains metadata for an active scan of a container image.')

export type AnalyzePackagesMetadataV1 = typeof AnalyzePackagesMetadataV1Schema.infer

export const BinarySchema = type({ 'name?': 'string', 'version?': 'string' })

export type Binary = typeof BinarySchema.infer

export const LanguagePackageDependencySchema = type({
  'package?': 'string',
  'version?': 'string',
}).describe(
  "Indicates a language package available between this package and the customer's resource artifact.",
)

export type LanguagePackageDependency = typeof LanguagePackageDependencySchema.infer

export const FileLocationSchema = type({
  'filePath?': type('string').describe(
    'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
  ),
}).describe('Indicates the location at which a package was found.')

export type FileLocation = typeof FileLocationSchema.infer

export const MaintainerSchema = type({ 'kind?': 'string', 'name?': 'string' })

export type Maintainer = typeof MaintainerSchema.infer

export const PackageDataSchema = type({
  'architecture?': type('string').describe('The architecture of the package.'),
  'binary?': BinarySchema.describe(
    "The binary package. This is significant when the source is different than the binary itself. Historically if they've differed, we've stored the name of the source and its version in the package/version fields, but we should also store the binary package info, as that's what's actually installed. See b/175908657#comment15.",
  ),
  'cpeUri?': type('string').describe(
    'The cpe_uri in [cpe format] (https://cpe.mitre.org/specification/) in which the vulnerability may manifest. Examples include distro or storage location for vulnerable jar.',
  ),
  'dependencyChain?': type(LanguagePackageDependencySchema)
    .array()
    .describe(
      "The dependency chain between this package and the user's artifact. List in order from the customer's package under review first, to the current package last. Inclusive of the original package and the current package.",
    ),
  'fileLocation?': type(FileLocationSchema)
    .array()
    .describe('The path to the jar file / go binary file.'),
  'hashDigest?': type('string').describe(
    'HashDigest stores the SHA512 hash digest of the jar file if the package is of type Maven. This field will be unset for non Maven packages.',
  ),
  'maintainer?': MaintainerSchema.describe('The maintainer of the package.'),
  'os?': type('string').describe(
    'The OS affected by a vulnerability Used to generate the cpe_uri for OS packages',
  ),
  'osVersion?': type('string').describe(
    'The version of the OS Used to generate the cpe_uri for OS packages',
  ),
  'package?': type('string').describe('The package being analysed for vulnerabilities'),
  'packageType?': type(
    "'PACKAGE_TYPE_UNSPECIFIED' | 'OS' | 'MAVEN' | 'GO' | 'GO_STDLIB' | 'PYPI' | 'NPM'",
  ).describe('The type of package: os, maven, go, etc.'),
  'patchedCve?': type('string[]').describe(
    'CVEs that this package is no longer vulnerable to go/drydock-dd-custom-binary-scanning',
  ),
  'unused?': 'string',
  'version?': type('string').describe('The version of the package being analysed'),
})

export type PackageData = typeof PackageDataSchema.infer

export const AnalyzePackagesRequestSchema = type({
  'packages?': type(PackageDataSchema).array().describe('The packages to analyze.'),
  'resourceUri?': type('string').describe(
    'Required. The resource URI of the container image being scanned.',
  ),
}).describe(
  'AnalyzePackagesRequest is the request to analyze a list of packages and create Vulnerability Occurrences for it.',
)

export type AnalyzePackagesRequest = typeof AnalyzePackagesRequestSchema.infer

export const AnalyzePackagesResponseSchema = type({
  'scan?': type('string').describe(
    'The name of the scan resource created by this successful scan.',
  ),
}).describe(
  'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
)

export type AnalyzePackagesResponse = typeof AnalyzePackagesResponseSchema.infer

export const AnalyzePackagesResponseV1Schema = type({
  'scan?': type('string').describe(
    'The name of the scan resource created by this successful scan.',
  ),
}).describe(
  'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
)

export type AnalyzePackagesResponseV1 = typeof AnalyzePackagesResponseV1Schema.infer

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

export const JwtSchema = type({
  'compactJwt?': type('string').describe(
    'The compact encoding of a JWS, which is always three base64 encoded strings joined by periods. For details, see: https://tools.ietf.org/html/rfc7515.html#section-3.1',
  ),
})

export type Jwt = typeof JwtSchema.infer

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

export const AttestationOccurrenceSchema = type({
  'jwts?': type(JwtSchema)
    .array()
    .describe(
      'One or more JWTs encoding a self-contained attestation. Each JWT encodes the payload that it verifies within the JWT itself. Verifier implementation SHOULD ignore the `serialized_payload` field when verifying these JWTs. If only JWTs are present on this AttestationOccurrence, then the `serialized_payload` SHOULD be left empty. Each JWT SHOULD encode a claim specific to the `resource_uri` of this Occurrence, but this is not validated by Grafeas metadata API implementations. The JWT itself is opaque to Grafeas.',
    ),
  'serializedPayload?': type('string').describe(
    'Required. The serialized payload that is verified by one or more `signatures`.',
  ),
  'signatures?': type(SignatureSchema)
    .array()
    .describe(
      'One or more signatures over `serialized_payload`. Verifier implementations should consider this attestation message verified if at least one `signature` verifies `serialized_payload`. See `Signature` in common.proto for more details on signature structure and verification.',
    ),
}).describe(
  'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for lookup (how to find this attestation if you already know the authority and artifact to be verified) and intent (for which authority this attestation was intended to sign.',
)

export type AttestationOccurrence = typeof AttestationOccurrenceSchema.infer

export const BuilderConfigSchema = type({ 'id?': 'string' })

export type BuilderConfig = typeof BuilderConfigSchema.infer

export const CompletenessSchema = type({
  'arguments?': type('boolean').describe(
    'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
  ),
  'environment?': type('boolean').describe(
    'If true, the builder claims that recipe.environment is claimed to be complete.',
  ),
  'materials?': type('boolean').describe(
    'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
  ),
}).describe('Indicates that the builder claims certain fields in this message to be complete.')

export type Completeness = typeof CompletenessSchema.infer

export const MetadataSchema = type({
  'buildFinishedOn?': type('string').describe('The timestamp of when the build completed.'),
  'buildInvocationId?': type('string').describe(
    'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
  ),
  'buildStartedOn?': type('string').describe('The timestamp of when the build started.'),
  'completeness?': CompletenessSchema.describe(
    'Indicates that the builder claims certain fields in this message to be complete.',
  ),
  'reproducible?': type('boolean').describe(
    'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
  ),
}).describe('Other properties of the build.')

export type Metadata = typeof MetadataSchema.infer

export const RecipeSchema = type({
  'arguments?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Since the arguments field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
    ),
  'definedInMaterial?': type('string').describe(
    'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
  ),
  'entryPoint?': type('string').describe(
    'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
  ),
  'environment?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Since the environment field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
    ),
  'type?': type('string').describe(
    'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
  ),
}).describe(
  'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
)

export type Recipe = typeof RecipeSchema.infer

export const InTotoProvenanceSchema = type({
  'builderConfig?': BuilderConfigSchema.describe('required'),
  'materials?': type('string[]').describe(
    'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
  ),
  'metadata?': MetadataSchema,
  'recipe?': RecipeSchema.describe(
    'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
  ),
})

export type InTotoProvenance = typeof InTotoProvenanceSchema.infer

export const SlsaBuilderSchema = type({ 'id?': 'string' })

export type SlsaBuilder = typeof SlsaBuilderSchema.infer

export const MaterialSchema = type({ 'digest?': type({ '[string]': 'string' }), 'uri?': 'string' })

export type Material = typeof MaterialSchema.infer

export const SlsaCompletenessSchema = type({
  'arguments?': type('boolean').describe(
    'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
  ),
  'environment?': type('boolean').describe(
    'If true, the builder claims that recipe.environment is claimed to be complete.',
  ),
  'materials?': type('boolean').describe(
    'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
  ),
}).describe('Indicates that the builder claims certain fields in this message to be complete.')

export type SlsaCompleteness = typeof SlsaCompletenessSchema.infer

export const SlsaMetadataSchema = type({
  'buildFinishedOn?': type('string').describe('The timestamp of when the build completed.'),
  'buildInvocationId?': type('string').describe(
    'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
  ),
  'buildStartedOn?': type('string').describe('The timestamp of when the build started.'),
  'completeness?': SlsaCompletenessSchema.describe(
    'Indicates that the builder claims certain fields in this message to be complete.',
  ),
  'reproducible?': type('boolean').describe(
    'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
  ),
}).describe('Other properties of the build.')

export type SlsaMetadata = typeof SlsaMetadataSchema.infer

export const SlsaRecipeSchema = type({
  'arguments?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Depending on the recipe Type, the structure may be different.',
  ),
  'definedInMaterial?': type('string').describe(
    'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
  ),
  'entryPoint?': type('string').describe(
    'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
  ),
  'environment?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Depending on the recipe Type, the structure may be different.',
  ),
  'type?': type('string').describe(
    'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
  ),
}).describe(
  'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
)

export type SlsaRecipe = typeof SlsaRecipeSchema.infer

export const SlsaProvenanceSchema = type({
  'builder?': SlsaBuilderSchema.describe('required'),
  'materials?': type(MaterialSchema)
    .array()
    .describe(
      'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
    ),
  'metadata?': SlsaMetadataSchema,
  'recipe?': SlsaRecipeSchema.describe(
    'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
  ),
})

export type SlsaProvenance = typeof SlsaProvenanceSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema = type({ 'id?': 'string' }).describe(
  'Identifies the entity that executed the recipe, which is trusted to have correctly performed the operation and populated this provenance.',
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema = type({
  'digest?': type({ '[string]': 'string' }),
  'entryPoint?': 'string',
  'uri?': 'string',
}).describe(
  'Describes where the config file that kicked off the build came from. This is effectively a pointer to the source where buildConfig came from.',
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema = type({
  'configSource?': GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema,
  'environment?': type({ '[string]': type('unknown').describe('Properties of the object.') }),
  'parameters?': type({ '[string]': type('unknown').describe('Properties of the object.') }),
}).describe('Identifies the event that kicked off the build.')

export type GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema = type({
  'digest?': type({ '[string]': 'string' }),
  'uri?': 'string',
}).describe(
  'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on.',
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema = type({
  'environment?': 'boolean',
  'materials?': 'boolean',
  'parameters?': 'boolean',
}).describe('Indicates that the builder claims certain fields in this message to be complete.')

export type GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema.infer

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema = type({
  'buildFinishedOn?': 'string',
  'buildInvocationId?': 'string',
  'buildStartedOn?': 'string',
  'completeness?': GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema,
  'reproducible?': 'boolean',
}).describe('Other properties of the build.')

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata =
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema.infer

export const SlsaProvenanceZeroTwoSchema = type({
  'buildConfig?': type({ '[string]': type('unknown').describe('Properties of the object.') }),
  'buildType?': 'string',
  'builder?': GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema,
  'invocation?': GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema,
  'materials?': type(GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema).array(),
  'metadata?': GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema,
}).describe('See full explanation of fields at slsa.dev/provenance/v0.2.')

export type SlsaProvenanceZeroTwo = typeof SlsaProvenanceZeroTwoSchema.infer

export const SubjectSchema = type({
  'digest?': type({ '[string]': 'string' }).describe(
    '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
  ),
  'name?': 'string',
})

export type Subject = typeof SubjectSchema.infer

export const InTotoStatementSchema = type({
  '_type?': type('string').describe('Always `https://in-toto.io/Statement/v0.1`.'),
  'predicateType?': type('string').describe(
    '`https://slsa.dev/provenance/v0.1` for SlsaProvenance.',
  ),
  'provenance?': InTotoProvenanceSchema,
  'slsaProvenance?': SlsaProvenanceSchema,
  'slsaProvenanceZeroTwo?': SlsaProvenanceZeroTwoSchema,
  'subject?': type(SubjectSchema).array(),
}).describe(
  'Spec defined at https://github.com/in-toto/attestation/tree/main/spec#statement The serialized InTotoStatement will be stored as Envelope.payload. Envelope.payloadType is always "application/vnd.in-toto+json".',
)

export type InTotoStatement = typeof InTotoStatementSchema.infer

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
  'type?': type('string').describe(
    'Required. The type of hash that was performed, e.g. "SHA-256".',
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

export const BuildOccurrenceSchema = type({
  'intotoProvenance?': InTotoProvenanceSchema.describe(
    'Deprecated. See InTotoStatement for the replacement. In-toto Provenance representation as defined in spec.',
  ),
  'intotoStatement?': InTotoStatementSchema.describe(
    "In-toto Statement representation as defined in spec. The intoto_statement can contain any type of provenance. The serialized payload of the statement can be stored and signed in the Occurrence's envelope.",
  ),
  'provenance?': BuildProvenanceSchema.describe('The actual provenance for the build.'),
  'provenanceBytes?': type('string').describe(
    'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
  ),
}).describe('Details of a build occurrence.')

export type BuildOccurrence = typeof BuildOccurrenceSchema.infer

export const CVSSSchema = type({
  'attackComplexity?':
    "'ATTACK_COMPLEXITY_UNSPECIFIED' | 'ATTACK_COMPLEXITY_LOW' | 'ATTACK_COMPLEXITY_HIGH' | 'ATTACK_COMPLEXITY_MEDIUM'",
  'attackVector?': type(
    "'ATTACK_VECTOR_UNSPECIFIED' | 'ATTACK_VECTOR_NETWORK' | 'ATTACK_VECTOR_ADJACENT' | 'ATTACK_VECTOR_LOCAL' | 'ATTACK_VECTOR_PHYSICAL'",
  ).describe(
    'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments.',
  ),
  'authentication?':
    "'AUTHENTICATION_UNSPECIFIED' | 'AUTHENTICATION_MULTIPLE' | 'AUTHENTICATION_SINGLE' | 'AUTHENTICATION_NONE'",
  'availabilityImpact?':
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  'baseScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The base score is a function of the base metric scores.'),
  'confidentialityImpact?':
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  'exploitabilityScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  'impactScore?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'integrityImpact?':
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE' | 'IMPACT_PARTIAL' | 'IMPACT_COMPLETE'",
  'privilegesRequired?':
    "'PRIVILEGES_REQUIRED_UNSPECIFIED' | 'PRIVILEGES_REQUIRED_NONE' | 'PRIVILEGES_REQUIRED_LOW' | 'PRIVILEGES_REQUIRED_HIGH'",
  'scope?': "'SCOPE_UNSPECIFIED' | 'SCOPE_UNCHANGED' | 'SCOPE_CHANGED'",
  'userInteraction?':
    "'USER_INTERACTION_UNSPECIFIED' | 'USER_INTERACTION_NONE' | 'USER_INTERACTION_REQUIRED'",
}).describe(
  'Common Vulnerability Scoring System. For details, see https://www.first.org/cvss/specification-document This is a message we will try to use for storing various versions of CVSS rather than making a separate proto for storing a specific version.',
)

export type CVSS = typeof CVSSSchema.infer

export const CategorySchema = type({
  'categoryId?': type('string').describe('The identifier of the category.'),
  'name?': type('string').describe('The localized name of the category.'),
}).describe('The category to which the update belongs.')

export type Category = typeof CategorySchema.infer

export const NonCompliantFileSchema = type({
  'displayCommand?': type('string').describe('Command to display the non-compliant files.'),
  'path?': type('string').describe('Empty if `display_command` is set.'),
  'reason?': type('string').describe('Explains why a file is non compliant for a CIS check.'),
}).describe(
  "Details about files that caused a compliance check to fail. display_command is a single command that can be used to display a list of non compliant files. When there is no such command, we can also iterate a list of non compliant file using 'path'.",
)

export type NonCompliantFile = typeof NonCompliantFileSchema.infer

export const ComplianceOccurrenceSchema = type({
  'nonComplianceReason?': 'string',
  'nonCompliantFiles?': type(NonCompliantFileSchema).array(),
}).describe(
  'An indication that the compliance checks in the associated ComplianceNote were not satisfied for particular resources or a specified reason.',
)

export type ComplianceOccurrence = typeof ComplianceOccurrenceSchema.infer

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

export const DSSEAttestationOccurrenceSchema = type({
  'envelope?': EnvelopeSchema.describe(
    'If doing something security critical, make sure to verify the signatures in this metadata.',
  ),
  'statement?': InTotoStatementSchema,
}).describe(
  'Deprecated. Prefer to use a regular Occurrence, and populate the Envelope at the top level of the Occurrence.',
)

export type DSSEAttestationOccurrence = typeof DSSEAttestationOccurrenceSchema.infer

export const DeploymentOccurrenceSchema = type({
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

export type DeploymentOccurrence = typeof DeploymentOccurrenceSchema.infer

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

export const DiscoveryOccurrenceSchema = type({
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
  'archiveTime?': type('string').describe(
    'Output only. The time occurrences related to this discovery occurrence were archived.',
  ),
  'continuousAnalysis?': type("'CONTINUOUS_ANALYSIS_UNSPECIFIED' | 'ACTIVE' | 'INACTIVE'").describe(
    'Whether the resource is continuously analyzed.',
  ),
  'cpe?': type('string').describe('The CPE of the resource being scanned.'),
  'lastScanTime?': type('string').describe('The last time this resource was scanned.'),
}).describe('Provides information about the analysis status of a discovered resource.')

export type DiscoveryOccurrence = typeof DiscoveryOccurrenceSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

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

export const GrafeasV1FileLocationSchema = type({
  'filePath?': type('string').describe(
    'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
  ),
}).describe('Indicates the location at which a package was found.')

export type GrafeasV1FileLocation = typeof GrafeasV1FileLocationSchema.infer

export const IdentitySchema = type({
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The revision number of the update.',
  ),
  'updateId?': type('string').describe('The revision independent identifier of the update.'),
}).describe('The unique identifier of the update.')

export type Identity = typeof IdentitySchema.infer

export const LayerSchema = type({
  'arguments?': type('string').describe('The recovered arguments to the Dockerfile directive.'),
  'directive?': type('string').describe(
    'Required. The recovered Dockerfile directive used to construct this layer. See https://docs.docker.com/engine/reference/builder/ for more information.',
  ),
}).describe('Layer holds metadata specific to a layer of a Docker image.')

export type Layer = typeof LayerSchema.infer

export const ImageOccurrenceSchema = type({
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
  'Details of the derived image portion of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
)

export type ImageOccurrence = typeof ImageOccurrenceSchema.infer

export const JustificationSchema = type({
  'details?': type('string').describe('Additional details on why this justification was chosen.'),
  'justificationType?': type(
    "'JUSTIFICATION_TYPE_UNSPECIFIED' | 'COMPONENT_NOT_PRESENT' | 'VULNERABLE_CODE_NOT_PRESENT' | 'VULNERABLE_CODE_NOT_IN_EXECUTE_PATH' | 'VULNERABLE_CODE_CANNOT_BE_CONTROLLED_BY_ADVERSARY' | 'INLINE_MITIGATIONS_ALREADY_EXIST'",
  ).describe('The justification type for this vulnerability.'),
}).describe(
  'Justification provides the justification when the state of the assessment if NOT_AFFECTED.',
)

export type Justification = typeof JustificationSchema.infer

export const LicenseSchema = type({
  'comments?': type('string').describe('Comments'),
  'expression?': type('string').describe(
    'Often a single license can be used to represent the licensing terms. Sometimes it is necessary to include a choice of one or more licenses or some combination of license identifiers. Examples: "LGPL-2.1-only OR MIT", "LGPL-2.1-only AND MIT", "GPL-2.0-or-later WITH Bison-exception-2.2".',
  ),
}).describe('License information.')

export type License = typeof LicenseSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const VersionSchema = type({
  'epoch?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Used to correct mistakes in the version numbering scheme.',
  ),
  'fullName?': type('string').describe(
    'Human readable version string. This string is of the form :- and is only set when kind is NORMAL.',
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

export const LocationSchema = type({
  'cpeUri?': type('string').describe(
    'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/)',
  ),
  'path?': type('string').describe(
    'The path from which we gathered that this package/version is installed.',
  ),
  'version?': VersionSchema.describe('Deprecated. The version installed at this location.'),
}).describe(
  "An occurrence of a particular package installation found within a system's filesystem. E.g., glibc was found in `/var/lib/dpkg/status`.",
)

export type Location = typeof LocationSchema.infer

export const PackageOccurrenceSchema = type({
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
}).describe('Details on how a particular software package was installed on a system.')

export type PackageOccurrence = typeof PackageOccurrenceSchema.infer

export const UpgradeDistributionSchema = type({
  'classification?': type('string').describe(
    'The operating system classification of this Upgrade, as specified by the upstream operating system upgrade feed. For Windows the classification is one of the category_ids listed at https://docs.microsoft.com/en-us/previous-versions/windows/desktop/ff357803(v=vs.85)',
  ),
  'cpeUri?': type('string').describe(
    'Required - The specific operating system this metadata applies to. See https://cpe.mitre.org/specification/.',
  ),
  'cve?': type('string[]').describe('The cve tied to this Upgrade.'),
  'severity?': type('string').describe(
    'The severity as specified by the upstream operating system.',
  ),
}).describe(
  'The Upgrade Distribution represents metadata about the Upgrade for each operating system (CPE). Some distributions have additional metadata around updates, classifying them into various categories and severities.',
)

export type UpgradeDistribution = typeof UpgradeDistributionSchema.infer

export const WindowsUpdateSchema = type({
  'categories?': type(CategorySchema)
    .array()
    .describe('The list of categories to which the update belongs.'),
  'description?': type('string').describe('The localized description of the update.'),
  'identity?': IdentitySchema.describe('Required - The unique identifier for the update.'),
  'kbArticleIds?': type('string[]').describe(
    'The Microsoft Knowledge Base article IDs that are associated with the update.',
  ),
  'lastPublishedTimestamp?': type('string').describe('The last published timestamp of the update.'),
  'supportUrl?': type('string').describe(
    'The hyperlink to the support information for the update.',
  ),
  'title?': type('string').describe('The localized title of the update.'),
}).describe(
  'Windows Update represents the metadata about the update for the Windows operating system. The fields in this message come from the Windows Update API documented at https://docs.microsoft.com/en-us/windows/win32/api/wuapi/nn-wuapi-iupdate.',
)

export type WindowsUpdate = typeof WindowsUpdateSchema.infer

export const UpgradeOccurrenceSchema = type({
  'distribution?': UpgradeDistributionSchema.describe(
    'Metadata about the upgrade for available for the specific operating system for the resource_url. This allows efficient filtering, as well as making it easier to use the occurrence.',
  ),
  'package?': type('string').describe(
    'Required for non-Windows OS. The package this Upgrade is for.',
  ),
  'parsedVersion?': VersionSchema.describe(
    'Required for non-Windows OS. The version of the package in a machine + human readable form.',
  ),
  'windowsUpdate?': WindowsUpdateSchema.describe(
    'Required for Windows OS. Represents the metadata about the Windows update.',
  ),
}).describe(
  'An Upgrade Occurrence represents that a specific resource_url could install a specific upgrade. This presence is supplied via local sources (i.e. it is present in the mirror and the running system has noticed its availability). For Windows, both distribution and windows_update contain information for the Windows update.',
)

export type UpgradeOccurrence = typeof UpgradeOccurrenceSchema.infer

export const PackageIssueSchema = type({
  'affectedCpeUri?': type('string').describe(
    'Required. The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was found in.',
  ),
  'affectedPackage?': type('string').describe(
    'Required. The package this vulnerability was found in.',
  ),
  'affectedVersion?': VersionSchema.describe(
    'Required. The version of the package that is installed on the resource affected by this vulnerability.',
  ),
  'effectiveSeverity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe(
    'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
  ),
  'fileLocation?': type(GrafeasV1FileLocationSchema)
    .array()
    .describe('The location at which this package was found.'),
  'fixAvailable?': type('boolean').describe(
    'Output only. Whether a fix is available for this package.',
  ),
  'fixedCpeUri?': type('string').describe(
    'The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was fixed in. It is possible for this to be different from the affected_cpe_uri.',
  ),
  'fixedPackage?': type('string').describe(
    'The package this vulnerability was fixed in. It is possible for this to be different from the affected_package.',
  ),
  'fixedVersion?': VersionSchema.describe(
    'Required. The version of the package this vulnerability was fixed in. Setting this to VersionKind.MAXIMUM means no fix is yet available.',
  ),
  'packageType?': type('string').describe('The type of package (e.g. OS, MAVEN, GO).'),
}).describe(
  'A detail for a distro and package this vulnerability occurrence was found in and its associated fix (if one is available).',
)

export type PackageIssue = typeof PackageIssueSchema.infer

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

export const VulnerabilityOccurrenceSchema = type({
  'cvssScore?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0 - 10 where 0 indicates low severity and 10 indicates high severity.',
    ),
  'cvssV2?': CVSSSchema.describe('The cvss v2 score for the vulnerability.'),
  'cvssVersion?': type("'CVSS_VERSION_UNSPECIFIED' | 'CVSS_VERSION_2' | 'CVSS_VERSION_3'").describe(
    'Output only. CVSS version used to populate cvss_score and severity.',
  ),
  'cvssv3?': CVSSSchema.describe('The cvss v3 score for the vulnerability.'),
  'effectiveSeverity?': type(
    "'SEVERITY_UNSPECIFIED' | 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'",
  ).describe(
    'The distro assigned severity for this vulnerability when it is available, otherwise this is the note provider assigned severity. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
  ),
  'fixAvailable?': type('boolean').describe(
    'Output only. Whether at least one of the affected packages has a fix available.',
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
  ).describe('Output only. The note provider assigned severity of this vulnerability.'),
  'shortDescription?': type('string').describe(
    'Output only. A one sentence description of this vulnerability.',
  ),
  'type?': type('string').describe(
    'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
  ),
  'vexAssessment?': VexAssessmentSchema,
}).describe('An occurrence of a severity vulnerability on a resource.')

export type VulnerabilityOccurrence = typeof VulnerabilityOccurrenceSchema.infer

export const OccurrenceSchema = type({
  'attestation?': AttestationOccurrenceSchema.describe('Describes an attestation of an artifact.'),
  'build?': BuildOccurrenceSchema.describe('Describes a verifiable build.'),
  'compliance?': ComplianceOccurrenceSchema.describe(
    'Describes a compliance violation on a linked resource.',
  ),
  'createTime?': type('string').describe('Output only. The time this occurrence was created.'),
  'deployment?': DeploymentOccurrenceSchema.describe(
    'Describes the deployment of an artifact on a runtime.',
  ),
  'discovery?': DiscoveryOccurrenceSchema.describe('Describes when a resource was discovered.'),
  'dsseAttestation?': DSSEAttestationOccurrenceSchema.describe(
    'Describes an attestation of an artifact using dsse.',
  ),
  'envelope?': EnvelopeSchema.describe('https://github.com/secure-systems-lab/dsse'),
  'image?': ImageOccurrenceSchema.describe(
    'Describes how this resource derives from the basis in the associated note.',
  ),
  'kind?': type(
    "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'UPGRADE' | 'COMPLIANCE' | 'DSSE_ATTESTATION' | 'VULNERABILITY_ASSESSMENT'",
  ).describe(
    'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
  ),
  'name?': type('string').describe(
    'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
  ),
  'noteName?': type('string').describe(
    'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
  ),
  'package?': PackageOccurrenceSchema.describe(
    'Describes the installation of a package on the linked resource.',
  ),
  'remediation?': type('string').describe(
    'A description of actions that can be taken to remedy the note.',
  ),
  'resourceUri?': type('string').describe(
    'Required. Immutable. A URI that represents the resource for which the occurrence applies. For example, `https://gcr.io/project/image@sha256:123abc` for a Docker image.',
  ),
  'updateTime?': type('string').describe('Output only. The time this occurrence was last updated.'),
  'upgrade?': UpgradeOccurrenceSchema.describe(
    'Describes an available package upgrade on the linked resource.',
  ),
  'vulnerability?': VulnerabilityOccurrenceSchema.describe('Describes a security vulnerability.'),
}).describe('An instance of an analysis type that has been found on a resource.')

export type Occurrence = typeof OccurrenceSchema.infer

export const ListVulnerabilitiesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A page token that can be used in a subsequent call to ListVulnerabilities to continue retrieving results.',
  ),
  'occurrences?': type(OccurrenceSchema)
    .array()
    .describe('The list of Vulnerability Occurrences resulting from a scan.'),
}).describe(
  'ListVulnerabilitiesResponse contains a single page of vulnerabilities resulting from a scan.',
)

export type ListVulnerabilitiesResponse = typeof ListVulnerabilitiesResponseSchema.infer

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
  response: { '~standard': OperationSchema['~standard'] },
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

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1beta1NameCancelHandler = defineHandler({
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

export const postV1beta1NameWaitHandler = defineHandler({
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
      'timeout?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1beta1ParentScansAnalyzePackagesHandler = defineHandler({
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
  json: { '~standard': AnalyzePackagesRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1beta1ParentVulnerabilitiesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListVulnerabilitiesResponseSchema['~standard'] },
})
