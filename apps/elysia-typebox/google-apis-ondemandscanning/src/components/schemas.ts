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

export const AnalyzePackagesMetadataSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'When the scan was created.' })),
    resourceUri: t.Optional(
      t.String({ description: 'The resource URI of the container image being scanned.' }),
    ),
  },
  {
    description:
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
  },
)

export const AnalyzePackagesMetadataV1Schema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'When the scan was created.' })),
    resourceUri: t.Optional(
      t.String({ description: 'The resource URI of the container image being scanned.' }),
    ),
  },
  {
    description:
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
  },
)

export const BinarySchema = t.Object({
  name: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const LanguagePackageDependencySchema = t.Object(
  { package: t.Optional(t.String()), version: t.Optional(t.String()) },
  {
    description:
      "Indicates a language package available between this package and the customer's resource artifact.",
  },
)

export const FileLocationSchema = t.Object(
  {
    filePath: t.Optional(
      t.String({
        description:
          'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
      }),
    ),
  },
  { description: 'Indicates the location at which a package was found.' },
)

export const MaintainerSchema = t.Object({
  kind: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const PackageDataSchema = t.Object({
  architecture: t.Optional(t.String({ description: 'The architecture of the package.' })),
  binary: t.Optional(BinarySchema),
  cpeUri: t.Optional(
    t.String({
      description:
        'The cpe_uri in [cpe format] (https://cpe.mitre.org/specification/) in which the vulnerability may manifest. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  dependencyChain: t.Optional(
    t.Array(LanguagePackageDependencySchema, {
      description:
        "The dependency chain between this package and the user's artifact. List in order from the customer's package under review first, to the current package last. Inclusive of the original package and the current package.",
    }),
  ),
  fileLocation: t.Optional(
    t.Array(FileLocationSchema, { description: 'The path to the jar file / go binary file.' }),
  ),
  hashDigest: t.Optional(
    t.String({
      description:
        'HashDigest stores the SHA512 hash digest of the jar file if the package is of type Maven. This field will be unset for non Maven packages.',
    }),
  ),
  maintainer: t.Optional(MaintainerSchema),
  os: t.Optional(
    t.String({
      description:
        'The OS affected by a vulnerability Used to generate the cpe_uri for OS packages',
    }),
  ),
  osVersion: t.Optional(
    t.String({ description: 'The version of the OS Used to generate the cpe_uri for OS packages' }),
  ),
  package: t.Optional(t.String({ description: 'The package being analysed for vulnerabilities' })),
  packageType: t.Optional(
    t.UnionEnum(['PACKAGE_TYPE_UNSPECIFIED', 'OS', 'MAVEN', 'GO', 'GO_STDLIB', 'PYPI', 'NPM'], {
      description: 'The type of package: os, maven, go, etc.',
      default: undefined,
    }),
  ),
  patchedCve: t.Optional(
    t.Array(t.String(), {
      description:
        'CVEs that this package is no longer vulnerable to go/drydock-dd-custom-binary-scanning',
    }),
  ),
  unused: t.Optional(t.String()),
  version: t.Optional(t.String({ description: 'The version of the package being analysed' })),
})

export const AnalyzePackagesRequestSchema = t.Object(
  {
    packages: t.Optional(t.Array(PackageDataSchema, { description: 'The packages to analyze.' })),
    resourceUri: t.Optional(
      t.String({ description: 'Required. The resource URI of the container image being scanned.' }),
    ),
  },
  {
    description:
      'AnalyzePackagesRequest is the request to analyze a list of packages and create Vulnerability Occurrences for it.',
  },
)

export const AnalyzePackagesResponseSchema = t.Object(
  {
    scan: t.Optional(
      t.String({ description: 'The name of the scan resource created by this successful scan.' }),
    ),
  },
  {
    description:
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
  },
)

export const AnalyzePackagesResponseV1Schema = t.Object(
  {
    scan: t.Optional(
      t.String({ description: 'The name of the scan resource created by this successful scan.' }),
    ),
  },
  {
    description:
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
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

export const JwtSchema = t.Object({
  compactJwt: t.Optional(
    t.String({
      description:
        'The compact encoding of a JWS, which is always three base64 encoded strings joined by periods. For details, see: https://tools.ietf.org/html/rfc7515.html#section-3.1',
    }),
  ),
})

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

export const AttestationOccurrenceSchema = t.Object(
  {
    jwts: t.Optional(
      t.Array(JwtSchema, {
        description:
          'One or more JWTs encoding a self-contained attestation. Each JWT encodes the payload that it verifies within the JWT itself. Verifier implementation SHOULD ignore the `serialized_payload` field when verifying these JWTs. If only JWTs are present on this AttestationOccurrence, then the `serialized_payload` SHOULD be left empty. Each JWT SHOULD encode a claim specific to the `resource_uri` of this Occurrence, but this is not validated by Grafeas metadata API implementations. The JWT itself is opaque to Grafeas.',
      }),
    ),
    serializedPayload: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The serialized payload that is verified by one or more `signatures`.',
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
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for lookup (how to find this attestation if you already know the authority and artifact to be verified) and intent (for which authority this attestation was intended to sign.',
  },
)

export const BuilderConfigSchema = t.Object({ id: t.Optional(t.String()) })

export const CompletenessSchema = t.Object(
  {
    arguments: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
      }),
    ),
    environment: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that recipe.environment is claimed to be complete.',
      }),
    ),
    materials: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
      }),
    ),
  },
  {
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export const MetadataSchema = t.Object(
  {
    buildFinishedOn: t.Optional(
      t.String({ description: 'The timestamp of when the build completed.' }),
    ),
    buildInvocationId: t.Optional(
      t.String({
        description:
          'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
      }),
    ),
    buildStartedOn: t.Optional(
      t.String({ description: 'The timestamp of when the build started.' }),
    ),
    completeness: t.Optional(CompletenessSchema),
    reproducible: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
      }),
    ),
  },
  { description: 'Other properties of the build.' },
)

export const RecipeSchema = t.Object(
  {
    arguments: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Since the arguments field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
      }),
    ),
    definedInMaterial: t.Optional(
      t.String({
        description:
          'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
      }),
    ),
    entryPoint: t.Optional(
      t.String({
        description:
          'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
      }),
    ),
    environment: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Since the environment field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
      }),
    ),
  },
  {
    description:
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
  },
)

export const InTotoProvenanceSchema = t.Object({
  builderConfig: t.Optional(BuilderConfigSchema),
  materials: t.Optional(
    t.Array(t.String(), {
      description:
        'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
    }),
  ),
  metadata: t.Optional(MetadataSchema),
  recipe: t.Optional(RecipeSchema),
})

export const SlsaBuilderSchema = t.Object({ id: t.Optional(t.String()) })

export const MaterialSchema = t.Object({
  digest: t.Optional(t.Record(t.String(), t.String())),
  uri: t.Optional(t.String()),
})

export const SlsaCompletenessSchema = t.Object(
  {
    arguments: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
      }),
    ),
    environment: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that recipe.environment is claimed to be complete.',
      }),
    ),
    materials: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
      }),
    ),
  },
  {
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export const SlsaMetadataSchema = t.Object(
  {
    buildFinishedOn: t.Optional(
      t.String({ description: 'The timestamp of when the build completed.' }),
    ),
    buildInvocationId: t.Optional(
      t.String({
        description:
          'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
      }),
    ),
    buildStartedOn: t.Optional(
      t.String({ description: 'The timestamp of when the build started.' }),
    ),
    completeness: t.Optional(SlsaCompletenessSchema),
    reproducible: t.Optional(
      t.Boolean({
        description:
          'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
      }),
    ),
  },
  { description: 'Other properties of the build.' },
)

export const SlsaRecipeSchema = t.Object(
  {
    arguments: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Depending on the recipe Type, the structure may be different.',
      }),
    ),
    definedInMaterial: t.Optional(
      t.String({
        description:
          'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
      }),
    ),
    entryPoint: t.Optional(
      t.String({
        description:
          'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
      }),
    ),
    environment: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Depending on the recipe Type, the structure may be different.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
      }),
    ),
  },
  {
    description:
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
  },
)

export const SlsaProvenanceSchema = t.Object({
  builder: t.Optional(SlsaBuilderSchema),
  materials: t.Optional(
    t.Array(MaterialSchema, {
      description:
        'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
    }),
  ),
  metadata: t.Optional(SlsaMetadataSchema),
  recipe: t.Optional(SlsaRecipeSchema),
})

export const GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema = t.Object(
  { id: t.Optional(t.String()) },
  {
    description:
      'Identifies the entity that executed the recipe, which is trusted to have correctly performed the operation and populated this provenance.',
  },
)

export const GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema = t.Object(
  {
    digest: t.Optional(t.Record(t.String(), t.String())),
    entryPoint: t.Optional(t.String()),
    uri: t.Optional(t.String()),
  },
  {
    description:
      'Describes where the config file that kicked off the build came from. This is effectively a pointer to the source where buildConfig came from.',
  },
)

export const GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema = t.Object(
  {
    configSource: t.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema),
    environment: t.Optional(t.Record(t.String(), t.Unknown())),
    parameters: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { description: 'Identifies the event that kicked off the build.' },
)

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema = t.Object(
  { digest: t.Optional(t.Record(t.String(), t.String())), uri: t.Optional(t.String()) },
  {
    description:
      'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on.',
  },
)

export const GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema = t.Object(
  {
    environment: t.Optional(t.Boolean()),
    materials: t.Optional(t.Boolean()),
    parameters: t.Optional(t.Boolean()),
  },
  {
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema = t.Object(
  {
    buildFinishedOn: t.Optional(t.String()),
    buildInvocationId: t.Optional(t.String()),
    buildStartedOn: t.Optional(t.String()),
    completeness: t.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema),
    reproducible: t.Optional(t.Boolean()),
  },
  { description: 'Other properties of the build.' },
)

export const SlsaProvenanceZeroTwoSchema = t.Object(
  {
    buildConfig: t.Optional(t.Record(t.String(), t.Unknown())),
    buildType: t.Optional(t.String()),
    builder: t.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema),
    invocation: t.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema),
    materials: t.Optional(t.Array(GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema)),
    metadata: t.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema),
  },
  { description: 'See full explanation of fields at slsa.dev/provenance/v0.2.' },
)

export const SubjectSchema = t.Object({
  digest: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
    }),
  ),
  name: t.Optional(t.String()),
})

export const InTotoStatementSchema = t.Object(
  {
    _type: t.Optional(t.String({ description: 'Always `https://in-toto.io/Statement/v0.1`.' })),
    predicateType: t.Optional(
      t.String({ description: '`https://slsa.dev/provenance/v0.1` for SlsaProvenance.' }),
    ),
    provenance: t.Optional(InTotoProvenanceSchema),
    slsaProvenance: t.Optional(SlsaProvenanceSchema),
    slsaProvenanceZeroTwo: t.Optional(SlsaProvenanceZeroTwoSchema),
    subject: t.Optional(t.Array(SubjectSchema)),
  },
  {
    description:
      'Spec defined at https://github.com/in-toto/attestation/tree/main/spec#statement The serialized InTotoStatement will be stored as Envelope.payload. Envelope.payloadType is always "application/vnd.in-toto+json".',
  },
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
      t.String({ description: 'Required. The type of hash that was performed, e.g. "SHA-256".' }),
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

export const BuildOccurrenceSchema = t.Object(
  {
    intotoProvenance: t.Optional(InTotoProvenanceSchema),
    intotoStatement: t.Optional(InTotoStatementSchema),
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
    authentication: t.Optional(
      t.UnionEnum(
        [
          'AUTHENTICATION_UNSPECIFIED',
          'AUTHENTICATION_MULTIPLE',
          'AUTHENTICATION_SINGLE',
          'AUTHENTICATION_NONE',
        ],
        { default: undefined },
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
        { default: undefined },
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
        { default: undefined },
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
        { default: undefined },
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
      'Common Vulnerability Scoring System. For details, see https://www.first.org/cvss/specification-document This is a message we will try to use for storing various versions of CVSS rather than making a separate proto for storing a specific version.',
  },
)

export const CategorySchema = t.Object(
  {
    categoryId: t.Optional(t.String({ description: 'The identifier of the category.' })),
    name: t.Optional(t.String({ description: 'The localized name of the category.' })),
  },
  { description: 'The category to which the update belongs.' },
)

export const NonCompliantFileSchema = t.Object(
  {
    displayCommand: t.Optional(
      t.String({ description: 'Command to display the non-compliant files.' }),
    ),
    path: t.Optional(t.String({ description: 'Empty if `display_command` is set.' })),
    reason: t.Optional(
      t.String({ description: 'Explains why a file is non compliant for a CIS check.' }),
    ),
  },
  {
    description:
      "Details about files that caused a compliance check to fail. display_command is a single command that can be used to display a list of non compliant files. When there is no such command, we can also iterate a list of non compliant file using 'path'.",
  },
)

export const ComplianceOccurrenceSchema = t.Object(
  {
    nonComplianceReason: t.Optional(t.String()),
    nonCompliantFiles: t.Optional(t.Array(NonCompliantFileSchema)),
  },
  {
    description:
      'An indication that the compliance checks in the associated ComplianceNote were not satisfied for particular resources or a specified reason.',
  },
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

export const DSSEAttestationOccurrenceSchema = t.Object(
  { envelope: t.Optional(EnvelopeSchema), statement: t.Optional(InTotoStatementSchema) },
  {
    description:
      'Deprecated. Prefer to use a regular Occurrence, and populate the Envelope at the top level of the Occurrence.',
  },
)

export const DeploymentOccurrenceSchema = t.Object(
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

export const DiscoveryOccurrenceSchema = t.Object(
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
    archiveTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time occurrences related to this discovery occurrence were archived.',
        readOnly: true,
      }),
    ),
    continuousAnalysis: t.Optional(
      t.UnionEnum(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE'], {
        description: 'Whether the resource is continuously analyzed.',
        default: undefined,
      }),
    ),
    cpe: t.Optional(t.String({ description: 'The CPE of the resource being scanned.' })),
    lastScanTime: t.Optional(t.String({ description: 'The last time this resource was scanned.' })),
  },
  { description: 'Provides information about the analysis status of a discovered resource.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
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

export const GrafeasV1FileLocationSchema = t.Object(
  {
    filePath: t.Optional(
      t.String({
        description:
          'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
      }),
    ),
  },
  { description: 'Indicates the location at which a package was found.' },
)

export const IdentitySchema = t.Object(
  {
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The revision number of the update.',
      }),
    ),
    updateId: t.Optional(
      t.String({ description: 'The revision independent identifier of the update.' }),
    ),
  },
  { description: 'The unique identifier of the update.' },
)

export const LayerSchema = t.Object(
  {
    arguments: t.Optional(
      t.String({ description: 'The recovered arguments to the Dockerfile directive.' }),
    ),
    directive: t.Optional(
      t.String({
        description:
          'Required. The recovered Dockerfile directive used to construct this layer. See https://docs.docker.com/engine/reference/builder/ for more information.',
      }),
    ),
  },
  { description: 'Layer holds metadata specific to a layer of a Docker image.' },
)

export const ImageOccurrenceSchema = t.Object(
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
      'Details of the derived image portion of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
  },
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

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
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
    fullName: t.Optional(
      t.String({
        description:
          'Human readable version string. This string is of the form :- and is only set when kind is NORMAL.',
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

export const LocationSchema = t.Object(
  {
    cpeUri: t.Optional(
      t.String({
        description:
          'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/)',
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

export const PackageOccurrenceSchema = t.Object(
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
  { description: 'Details on how a particular software package was installed on a system.' },
)

export const UpgradeDistributionSchema = t.Object(
  {
    classification: t.Optional(
      t.String({
        description:
          'The operating system classification of this Upgrade, as specified by the upstream operating system upgrade feed. For Windows the classification is one of the category_ids listed at https://docs.microsoft.com/en-us/previous-versions/windows/desktop/ff357803(v=vs.85)',
      }),
    ),
    cpeUri: t.Optional(
      t.String({
        description:
          'Required - The specific operating system this metadata applies to. See https://cpe.mitre.org/specification/.',
      }),
    ),
    cve: t.Optional(t.Array(t.String(), { description: 'The cve tied to this Upgrade.' })),
    severity: t.Optional(
      t.String({ description: 'The severity as specified by the upstream operating system.' }),
    ),
  },
  {
    description:
      'The Upgrade Distribution represents metadata about the Upgrade for each operating system (CPE). Some distributions have additional metadata around updates, classifying them into various categories and severities.',
  },
)

export const WindowsUpdateSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(CategorySchema, {
        description: 'The list of categories to which the update belongs.',
      }),
    ),
    description: t.Optional(t.String({ description: 'The localized description of the update.' })),
    identity: t.Optional(IdentitySchema),
    kbArticleIds: t.Optional(
      t.Array(t.String(), {
        description:
          'The Microsoft Knowledge Base article IDs that are associated with the update.',
      }),
    ),
    lastPublishedTimestamp: t.Optional(
      t.String({ description: 'The last published timestamp of the update.' }),
    ),
    supportUrl: t.Optional(
      t.String({ description: 'The hyperlink to the support information for the update.' }),
    ),
    title: t.Optional(t.String({ description: 'The localized title of the update.' })),
  },
  {
    description:
      'Windows Update represents the metadata about the update for the Windows operating system. The fields in this message come from the Windows Update API documented at https://docs.microsoft.com/en-us/windows/win32/api/wuapi/nn-wuapi-iupdate.',
  },
)

export const UpgradeOccurrenceSchema = t.Object(
  {
    distribution: t.Optional(UpgradeDistributionSchema),
    package: t.Optional(
      t.String({ description: 'Required for non-Windows OS. The package this Upgrade is for.' }),
    ),
    parsedVersion: t.Optional(VersionSchema),
    windowsUpdate: t.Optional(WindowsUpdateSchema),
  },
  {
    description:
      'An Upgrade Occurrence represents that a specific resource_url could install a specific upgrade. This presence is supplied via local sources (i.e. it is present in the mirror and the running system has noticed its availability). For Windows, both distribution and windows_update contain information for the Windows update.',
  },
)

export const PackageIssueSchema = t.Object(
  {
    affectedCpeUri: t.Optional(
      t.String({
        description:
          'Required. The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was found in.',
      }),
    ),
    affectedPackage: t.Optional(
      t.String({ description: 'Required. The package this vulnerability was found in.' }),
    ),
    affectedVersion: t.Optional(VersionSchema),
    effectiveSeverity: t.ReadonlyOptional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description:
          'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
        readOnly: true,
        default: undefined,
      }),
    ),
    fileLocation: t.Optional(
      t.Array(GrafeasV1FileLocationSchema, {
        description: 'The location at which this package was found.',
      }),
    ),
    fixAvailable: t.Optional(
      t.Boolean({ description: 'Output only. Whether a fix is available for this package.' }),
    ),
    fixedCpeUri: t.Optional(
      t.String({
        description:
          'The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was fixed in. It is possible for this to be different from the affected_cpe_uri.',
      }),
    ),
    fixedPackage: t.Optional(
      t.String({
        description:
          'The package this vulnerability was fixed in. It is possible for this to be different from the affected_package.',
      }),
    ),
    fixedVersion: t.Optional(VersionSchema),
    packageType: t.Optional(t.String({ description: 'The type of package (e.g. OS, MAVEN, GO).' })),
  },
  {
    description:
      'A detail for a distro and package this vulnerability occurrence was found in and its associated fix (if one is available).',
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

export const VulnerabilityOccurrenceSchema = t.Object(
  {
    cvssScore: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0 - 10 where 0 indicates low severity and 10 indicates high severity.',
      }),
    ),
    cvssV2: t.Optional(CVSSSchema),
    cvssVersion: t.Optional(
      t.UnionEnum(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3'], {
        description: 'Output only. CVSS version used to populate cvss_score and severity.',
        default: undefined,
      }),
    ),
    cvssv3: t.Optional(CVSSSchema),
    effectiveSeverity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
        description:
          'The distro assigned severity for this vulnerability when it is available, otherwise this is the note provider assigned severity. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
        default: undefined,
      }),
    ),
    fixAvailable: t.Optional(
      t.Boolean({
        description:
          'Output only. Whether at least one of the affected packages has a fix available.',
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
        description: 'Output only. The note provider assigned severity of this vulnerability.',
        default: undefined,
      }),
    ),
    shortDescription: t.Optional(
      t.String({ description: 'Output only. A one sentence description of this vulnerability.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      }),
    ),
    vexAssessment: t.Optional(VexAssessmentSchema),
  },
  { description: 'An occurrence of a severity vulnerability on a resource.' },
)

export const OccurrenceSchema = t.Object(
  {
    attestation: t.Optional(AttestationOccurrenceSchema),
    build: t.Optional(BuildOccurrenceSchema),
    compliance: t.Optional(ComplianceOccurrenceSchema),
    createTime: t.Optional(
      t.String({ description: 'Output only. The time this occurrence was created.' }),
    ),
    deployment: t.Optional(DeploymentOccurrenceSchema),
    discovery: t.Optional(DiscoveryOccurrenceSchema),
    dsseAttestation: t.Optional(DSSEAttestationOccurrenceSchema),
    envelope: t.Optional(EnvelopeSchema),
    image: t.Optional(ImageOccurrenceSchema),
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
          'UPGRADE',
          'COMPLIANCE',
          'DSSE_ATTESTATION',
          'VULNERABILITY_ASSESSMENT',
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
    package: t.Optional(PackageOccurrenceSchema),
    remediation: t.Optional(
      t.String({ description: 'A description of actions that can be taken to remedy the note.' }),
    ),
    resourceUri: t.Optional(
      t.String({
        description:
          'Required. Immutable. A URI that represents the resource for which the occurrence applies. For example, `https://gcr.io/project/image@sha256:123abc` for a Docker image.',
      }),
    ),
    updateTime: t.Optional(
      t.String({ description: 'Output only. The time this occurrence was last updated.' }),
    ),
    upgrade: t.Optional(UpgradeOccurrenceSchema),
    vulnerability: t.Optional(VulnerabilityOccurrenceSchema),
  },
  { description: 'An instance of an analysis type that has been found on a resource.' },
)

export const ListVulnerabilitiesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A page token that can be used in a subsequent call to ListVulnerabilities to continue retrieving results.',
      }),
    ),
    occurrences: t.Optional(
      t.Array(OccurrenceSchema, {
        description: 'The list of Vulnerability Occurrences resulting from a scan.',
      }),
    ),
  },
  {
    description:
      'ListVulnerabilitiesResponse contains a single page of vulnerabilities resulting from a scan.',
  },
)
