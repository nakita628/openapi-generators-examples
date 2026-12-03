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

export const AnalyzePackagesMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('When the scan was created.')),
        resourceUri: v.pipe(
          v.string(),
          v.description('The resource URI of the container image being scanned.'),
        ),
      }),
    ),
    v.description(
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
    ),
  ),
  v.metadata({ ref: 'AnalyzePackagesMetadata' }),
)

export type AnalyzePackagesMetadata = v.InferOutput<typeof AnalyzePackagesMetadataSchema>

export const AnalyzePackagesMetadataV1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('When the scan was created.')),
        resourceUri: v.pipe(
          v.string(),
          v.description('The resource URI of the container image being scanned.'),
        ),
      }),
    ),
    v.description(
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
    ),
  ),
  v.metadata({ ref: 'AnalyzePackagesMetadataV1' }),
)

export type AnalyzePackagesMetadataV1 = v.InferOutput<typeof AnalyzePackagesMetadataV1Schema>

export const BinarySchema = v.pipe(
  v.partial(v.object({ name: v.string(), version: v.string() })),
  v.metadata({ ref: 'Binary' }),
)

export type Binary = v.InferOutput<typeof BinarySchema>

export const LanguagePackageDependencySchema = v.pipe(
  v.pipe(
    v.partial(v.object({ package: v.string(), version: v.string() })),
    v.description(
      "Indicates a language package available between this package and the customer's resource artifact.",
    ),
  ),
  v.metadata({ ref: 'LanguagePackageDependency' }),
)

export type LanguagePackageDependency = v.InferOutput<typeof LanguagePackageDependencySchema>

export const FileLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.pipe(
          v.string(),
          v.description(
            'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
          ),
        ),
      }),
    ),
    v.description('Indicates the location at which a package was found.'),
  ),
  v.metadata({ ref: 'FileLocation' }),
)

export type FileLocation = v.InferOutput<typeof FileLocationSchema>

export const MaintainerSchema = v.pipe(
  v.partial(v.object({ kind: v.string(), name: v.string() })),
  v.metadata({ ref: 'Maintainer' }),
)

export type Maintainer = v.InferOutput<typeof MaintainerSchema>

export const PackageDataSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.pipe(v.string(), v.description('The architecture of the package.')),
      binary: v.pipe(
        BinarySchema,
        v.description(
          "The binary package. This is significant when the source is different than the binary itself. Historically if they've differed, we've stored the name of the source and its version in the package/version fields, but we should also store the binary package info, as that's what's actually installed. See b/175908657#comment15.",
        ),
      ),
      cpeUri: v.pipe(
        v.string(),
        v.description(
          'The cpe_uri in [cpe format] (https://cpe.mitre.org/specification/) in which the vulnerability may manifest. Examples include distro or storage location for vulnerable jar.',
        ),
      ),
      dependencyChain: v.pipe(
        v.array(LanguagePackageDependencySchema),
        v.description(
          "The dependency chain between this package and the user's artifact. List in order from the customer's package under review first, to the current package last. Inclusive of the original package and the current package.",
        ),
      ),
      fileLocation: v.pipe(
        v.array(FileLocationSchema),
        v.description('The path to the jar file / go binary file.'),
      ),
      hashDigest: v.pipe(
        v.string(),
        v.description(
          'HashDigest stores the SHA512 hash digest of the jar file if the package is of type Maven. This field will be unset for non Maven packages.',
        ),
      ),
      maintainer: v.pipe(MaintainerSchema, v.description('The maintainer of the package.')),
      os: v.pipe(
        v.string(),
        v.description(
          'The OS affected by a vulnerability Used to generate the cpe_uri for OS packages',
        ),
      ),
      osVersion: v.pipe(
        v.string(),
        v.description('The version of the OS Used to generate the cpe_uri for OS packages'),
      ),
      package: v.pipe(v.string(), v.description('The package being analysed for vulnerabilities')),
      packageType: v.pipe(
        v.picklist(['PACKAGE_TYPE_UNSPECIFIED', 'OS', 'MAVEN', 'GO', 'GO_STDLIB', 'PYPI', 'NPM']),
        v.description('The type of package: os, maven, go, etc.'),
      ),
      patchedCve: v.pipe(
        v.array(v.string()),
        v.description(
          'CVEs that this package is no longer vulnerable to go/drydock-dd-custom-binary-scanning',
        ),
      ),
      unused: v.string(),
      version: v.pipe(v.string(), v.description('The version of the package being analysed')),
    }),
  ),
  v.metadata({ ref: 'PackageData' }),
)

export type PackageData = v.InferOutput<typeof PackageDataSchema>

export const AnalyzePackagesRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packages: v.pipe(v.array(PackageDataSchema), v.description('The packages to analyze.')),
        resourceUri: v.pipe(
          v.string(),
          v.description('Required. The resource URI of the container image being scanned.'),
        ),
      }),
    ),
    v.description(
      'AnalyzePackagesRequest is the request to analyze a list of packages and create Vulnerability Occurrences for it.',
    ),
  ),
  v.metadata({ ref: 'AnalyzePackagesRequest' }),
)

export type AnalyzePackagesRequest = v.InferOutput<typeof AnalyzePackagesRequestSchema>

export const AnalyzePackagesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scan: v.pipe(
          v.string(),
          v.description('The name of the scan resource created by this successful scan.'),
        ),
      }),
    ),
    v.description(
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
    ),
  ),
  v.metadata({ ref: 'AnalyzePackagesResponse' }),
)

export type AnalyzePackagesResponse = v.InferOutput<typeof AnalyzePackagesResponseSchema>

export const AnalyzePackagesResponseV1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        scan: v.pipe(
          v.string(),
          v.description('The name of the scan resource created by this successful scan.'),
        ),
      }),
    ),
    v.description(
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
    ),
  ),
  v.metadata({ ref: 'AnalyzePackagesResponseV1' }),
)

export type AnalyzePackagesResponseV1 = v.InferOutput<typeof AnalyzePackagesResponseV1Schema>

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

export const JwtSchema = v.pipe(
  v.partial(
    v.object({
      compactJwt: v.pipe(
        v.string(),
        v.description(
          'The compact encoding of a JWS, which is always three base64 encoded strings joined by periods. For details, see: https://tools.ietf.org/html/rfc7515.html#section-3.1',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Jwt' }),
)

export type Jwt = v.InferOutput<typeof JwtSchema>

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

export const AttestationOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jwts: v.pipe(
          v.array(JwtSchema),
          v.description(
            'One or more JWTs encoding a self-contained attestation. Each JWT encodes the payload that it verifies within the JWT itself. Verifier implementation SHOULD ignore the `serialized_payload` field when verifying these JWTs. If only JWTs are present on this AttestationOccurrence, then the `serialized_payload` SHOULD be left empty. Each JWT SHOULD encode a claim specific to the `resource_uri` of this Occurrence, but this is not validated by Grafeas metadata API implementations. The JWT itself is opaque to Grafeas.',
          ),
        ),
        serializedPayload: v.pipe(
          v.string(),
          v.description(
            'Required. The serialized payload that is verified by one or more `signatures`.',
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
      'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for lookup (how to find this attestation if you already know the authority and artifact to be verified) and intent (for which authority this attestation was intended to sign.',
    ),
  ),
  v.metadata({ ref: 'AttestationOccurrence' }),
)

export type AttestationOccurrence = v.InferOutput<typeof AttestationOccurrenceSchema>

export const BuilderConfigSchema = v.pipe(
  v.partial(v.object({ id: v.string() })),
  v.metadata({ ref: 'BuilderConfig' }),
)

export type BuilderConfig = v.InferOutput<typeof BuilderConfigSchema>

export const CompletenessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
          ),
        ),
        environment: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that recipe.environment is claimed to be complete.',
          ),
        ),
        materials: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
          ),
        ),
      }),
    ),
    v.description(
      'Indicates that the builder claims certain fields in this message to be complete.',
    ),
  ),
  v.metadata({ ref: 'Completeness' }),
)

export type Completeness = v.InferOutput<typeof CompletenessSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildFinishedOn: v.pipe(
          v.string(),
          v.description('The timestamp of when the build completed.'),
        ),
        buildInvocationId: v.pipe(
          v.string(),
          v.description(
            'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
          ),
        ),
        buildStartedOn: v.pipe(
          v.string(),
          v.description('The timestamp of when the build started.'),
        ),
        completeness: v.pipe(
          CompletenessSchema,
          v.description(
            'Indicates that the builder claims certain fields in this message to be complete.',
          ),
        ),
        reproducible: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
          ),
        ),
      }),
    ),
    v.description('Other properties of the build.'),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const RecipeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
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
            'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Since the arguments field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
          ),
        ),
        definedInMaterial: v.pipe(
          v.string(),
          v.description(
            'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
          ),
        ),
        entryPoint: v.pipe(
          v.string(),
          v.description(
            'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
          ),
        ),
        environment: v.pipe(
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
            'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Since the environment field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
          ),
        ),
      }),
    ),
    v.description(
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
    ),
  ),
  v.metadata({ ref: 'Recipe' }),
)

export type Recipe = v.InferOutput<typeof RecipeSchema>

export const InTotoProvenanceSchema = v.pipe(
  v.partial(
    v.object({
      builderConfig: v.pipe(BuilderConfigSchema, v.description('required')),
      materials: v.pipe(
        v.array(v.string()),
        v.description(
          'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
        ),
      ),
      metadata: MetadataSchema,
      recipe: v.pipe(
        RecipeSchema,
        v.description(
          'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'InTotoProvenance' }),
)

export type InTotoProvenance = v.InferOutput<typeof InTotoProvenanceSchema>

export const SlsaBuilderSchema = v.pipe(
  v.partial(v.object({ id: v.string() })),
  v.metadata({ ref: 'SlsaBuilder' }),
)

export type SlsaBuilder = v.InferOutput<typeof SlsaBuilderSchema>

export const MaterialSchema = v.pipe(
  v.partial(v.object({ digest: v.record(v.string(), v.string()), uri: v.string() })),
  v.metadata({ ref: 'Material' }),
)

export type Material = v.InferOutput<typeof MaterialSchema>

export const SlsaCompletenessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
          ),
        ),
        environment: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that recipe.environment is claimed to be complete.',
          ),
        ),
        materials: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
          ),
        ),
      }),
    ),
    v.description(
      'Indicates that the builder claims certain fields in this message to be complete.',
    ),
  ),
  v.metadata({ ref: 'SlsaCompleteness' }),
)

export type SlsaCompleteness = v.InferOutput<typeof SlsaCompletenessSchema>

export const SlsaMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildFinishedOn: v.pipe(
          v.string(),
          v.description('The timestamp of when the build completed.'),
        ),
        buildInvocationId: v.pipe(
          v.string(),
          v.description(
            'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
          ),
        ),
        buildStartedOn: v.pipe(
          v.string(),
          v.description('The timestamp of when the build started.'),
        ),
        completeness: v.pipe(
          SlsaCompletenessSchema,
          v.description(
            'Indicates that the builder claims certain fields in this message to be complete.',
          ),
        ),
        reproducible: v.pipe(
          v.boolean(),
          v.description(
            'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
          ),
        ),
      }),
    ),
    v.description('Other properties of the build.'),
  ),
  v.metadata({ ref: 'SlsaMetadata' }),
)

export type SlsaMetadata = v.InferOutput<typeof SlsaMetadataSchema>

export const SlsaRecipeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Depending on the recipe Type, the structure may be different.',
          ),
        ),
        definedInMaterial: v.pipe(
          v.string(),
          v.description(
            'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
          ),
        ),
        entryPoint: v.pipe(
          v.string(),
          v.description(
            'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
          ),
        ),
        environment: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Depending on the recipe Type, the structure may be different.',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
          ),
        ),
      }),
    ),
    v.description(
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
    ),
  ),
  v.metadata({ ref: 'SlsaRecipe' }),
)

export type SlsaRecipe = v.InferOutput<typeof SlsaRecipeSchema>

export const SlsaProvenanceSchema = v.pipe(
  v.partial(
    v.object({
      builder: v.pipe(SlsaBuilderSchema, v.description('required')),
      materials: v.pipe(
        v.array(MaterialSchema),
        v.description(
          'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
        ),
      ),
      metadata: SlsaMetadataSchema,
      recipe: v.pipe(
        SlsaRecipeSchema,
        v.description(
          'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SlsaProvenance' }),
)

export type SlsaProvenance = v.InferOutput<typeof SlsaProvenanceSchema>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ id: v.string() })),
    v.description(
      'Identifies the entity that executed the recipe, which is trusted to have correctly performed the operation and populated this provenance.',
    ),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        digest: v.record(v.string(), v.string()),
        entryPoint: v.string(),
        uri: v.string(),
      }),
    ),
    v.description(
      'Describes where the config file that kicked off the build came from. This is effectively a pointer to the source where buildConfig came from.',
    ),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configSource: GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema,
        environment: v.record(
          v.string(),
          v.pipe(v.any(), v.description('Properties of the object.')),
        ),
        parameters: v.record(
          v.string(),
          v.pipe(v.any(), v.description('Properties of the object.')),
        ),
      }),
    ),
    v.description('Identifies the event that kicked off the build.'),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ digest: v.record(v.string(), v.string()), uri: v.string() })),
    v.description(
      'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on.',
    ),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ environment: v.boolean(), materials: v.boolean(), parameters: v.boolean() }),
    ),
    v.description(
      'Indicates that the builder claims certain fields in this message to be complete.',
    ),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildFinishedOn: v.string(),
        buildInvocationId: v.string(),
        buildStartedOn: v.string(),
        completeness: GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema,
        reproducible: v.boolean(),
      }),
    ),
    v.description('Other properties of the build.'),
  ),
  v.metadata({ ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata' }),
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata = v.InferOutput<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema
>

export const SlsaProvenanceZeroTwoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildConfig: v.record(
          v.string(),
          v.pipe(v.any(), v.description('Properties of the object.')),
        ),
        buildType: v.string(),
        builder: GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema,
        invocation: GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema,
        materials: v.array(GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema),
        metadata: GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema,
      }),
    ),
    v.description('See full explanation of fields at slsa.dev/provenance/v0.2.'),
  ),
  v.metadata({ ref: 'SlsaProvenanceZeroTwo' }),
)

export type SlsaProvenanceZeroTwo = v.InferOutput<typeof SlsaProvenanceZeroTwoSchema>

export const SubjectSchema = v.pipe(
  v.partial(
    v.object({
      digest: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
        ),
      ),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Subject' }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const InTotoStatementSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _type: v.pipe(v.string(), v.description('Always `https://in-toto.io/Statement/v0.1`.')),
        predicateType: v.pipe(
          v.string(),
          v.description('`https://slsa.dev/provenance/v0.1` for SlsaProvenance.'),
        ),
        provenance: InTotoProvenanceSchema,
        slsaProvenance: SlsaProvenanceSchema,
        slsaProvenanceZeroTwo: SlsaProvenanceZeroTwoSchema,
        subject: v.array(SubjectSchema),
      }),
    ),
    v.description(
      'Spec defined at https://github.com/in-toto/attestation/tree/main/spec#statement The serialized InTotoStatement will be stored as Envelope.payload. Envelope.payloadType is always "application/vnd.in-toto+json".',
    ),
  ),
  v.metadata({ ref: 'InTotoStatement' }),
)

export type InTotoStatement = v.InferOutput<typeof InTotoStatementSchema>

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
          v.string(),
          v.description('Required. The type of hash that was performed, e.g. "SHA-256".'),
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

export const BuildOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        intotoProvenance: v.pipe(
          InTotoProvenanceSchema,
          v.description(
            'Deprecated. See InTotoStatement for the replacement. In-toto Provenance representation as defined in spec.',
          ),
        ),
        intotoStatement: v.pipe(
          InTotoStatementSchema,
          v.description(
            "In-toto Statement representation as defined in spec. The intoto_statement can contain any type of provenance. The serialized payload of the statement can be stored and signed in the Occurrence's envelope.",
          ),
        ),
        provenance: v.pipe(
          BuildProvenanceSchema,
          v.description('The actual provenance for the build.'),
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
  v.metadata({ ref: 'BuildOccurrence' }),
)

export type BuildOccurrence = v.InferOutput<typeof BuildOccurrenceSchema>

export const CVSSSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attackComplexity: v.picklist([
          'ATTACK_COMPLEXITY_UNSPECIFIED',
          'ATTACK_COMPLEXITY_LOW',
          'ATTACK_COMPLEXITY_HIGH',
          'ATTACK_COMPLEXITY_MEDIUM',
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
        authentication: v.picklist([
          'AUTHENTICATION_UNSPECIFIED',
          'AUTHENTICATION_MULTIPLE',
          'AUTHENTICATION_SINGLE',
          'AUTHENTICATION_NONE',
        ]),
        availabilityImpact: v.picklist([
          'IMPACT_UNSPECIFIED',
          'IMPACT_HIGH',
          'IMPACT_LOW',
          'IMPACT_NONE',
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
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
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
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
          'IMPACT_PARTIAL',
          'IMPACT_COMPLETE',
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
      'Common Vulnerability Scoring System. For details, see https://www.first.org/cvss/specification-document This is a message we will try to use for storing various versions of CVSS rather than making a separate proto for storing a specific version.',
    ),
  ),
  v.metadata({ ref: 'CVSS' }),
)

export type CVSS = v.InferOutput<typeof CVSSSchema>

export const CategorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categoryId: v.pipe(v.string(), v.description('The identifier of the category.')),
        name: v.pipe(v.string(), v.description('The localized name of the category.')),
      }),
    ),
    v.description('The category to which the update belongs.'),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const NonCompliantFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayCommand: v.pipe(
          v.string(),
          v.description('Command to display the non-compliant files.'),
        ),
        path: v.pipe(v.string(), v.description('Empty if `display_command` is set.')),
        reason: v.pipe(
          v.string(),
          v.description('Explains why a file is non compliant for a CIS check.'),
        ),
      }),
    ),
    v.description(
      "Details about files that caused a compliance check to fail. display_command is a single command that can be used to display a list of non compliant files. When there is no such command, we can also iterate a list of non compliant file using 'path'.",
    ),
  ),
  v.metadata({ ref: 'NonCompliantFile' }),
)

export type NonCompliantFile = v.InferOutput<typeof NonCompliantFileSchema>

export const ComplianceOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonComplianceReason: v.string(),
        nonCompliantFiles: v.array(NonCompliantFileSchema),
      }),
    ),
    v.description(
      'An indication that the compliance checks in the associated ComplianceNote were not satisfied for particular resources or a specified reason.',
    ),
  ),
  v.metadata({ ref: 'ComplianceOccurrence' }),
)

export type ComplianceOccurrence = v.InferOutput<typeof ComplianceOccurrenceSchema>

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

export const DSSEAttestationOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        envelope: v.pipe(
          EnvelopeSchema,
          v.description(
            'If doing something security critical, make sure to verify the signatures in this metadata.',
          ),
        ),
        statement: InTotoStatementSchema,
      }),
    ),
    v.description(
      'Deprecated. Prefer to use a regular Occurrence, and populate the Envelope at the top level of the Occurrence.',
    ),
  ),
  v.metadata({ ref: 'DSSEAttestationOccurrence' }),
)

export type DSSEAttestationOccurrence = v.InferOutput<typeof DSSEAttestationOccurrenceSchema>

export const DeploymentOccurrenceSchema = v.pipe(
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
  v.metadata({ ref: 'DeploymentOccurrence' }),
)

export type DeploymentOccurrence = v.InferOutput<typeof DeploymentOccurrenceSchema>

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

export const DiscoveryOccurrenceSchema = v.pipe(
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
        archiveTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time occurrences related to this discovery occurrence were archived.',
          ),
          v.metadata({ readOnly: true }),
        ),
        continuousAnalysis: v.pipe(
          v.picklist(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE']),
          v.description('Whether the resource is continuously analyzed.'),
        ),
        cpe: v.pipe(v.string(), v.description('The CPE of the resource being scanned.')),
        lastScanTime: v.pipe(v.string(), v.description('The last time this resource was scanned.')),
      }),
    ),
    v.description('Provides information about the analysis status of a discovered resource.'),
  ),
  v.metadata({ ref: 'DiscoveryOccurrence' }),
)

export type DiscoveryOccurrence = v.InferOutput<typeof DiscoveryOccurrenceSchema>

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

export const GrafeasV1FileLocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.pipe(
          v.string(),
          v.description(
            'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
          ),
        ),
      }),
    ),
    v.description('Indicates the location at which a package was found.'),
  ),
  v.metadata({ ref: 'GrafeasV1FileLocation' }),
)

export type GrafeasV1FileLocation = v.InferOutput<typeof GrafeasV1FileLocationSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The revision number of the update.'),
        ),
        updateId: v.pipe(
          v.string(),
          v.description('The revision independent identifier of the update.'),
        ),
      }),
    ),
    v.description('The unique identifier of the update.'),
  ),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const LayerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arguments: v.pipe(
          v.string(),
          v.description('The recovered arguments to the Dockerfile directive.'),
        ),
        directive: v.pipe(
          v.string(),
          v.description(
            'Required. The recovered Dockerfile directive used to construct this layer. See https://docs.docker.com/engine/reference/builder/ for more information.',
          ),
        ),
      }),
    ),
    v.description('Layer holds metadata specific to a layer of a Docker image.'),
  ),
  v.metadata({ ref: 'Layer' }),
)

export type Layer = v.InferOutput<typeof LayerSchema>

export const ImageOccurrenceSchema = v.pipe(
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
      'Details of the derived image portion of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
    ),
  ),
  v.metadata({ ref: 'ImageOccurrence' }),
)

export type ImageOccurrence = v.InferOutput<typeof ImageOccurrenceSchema>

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

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(OperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'ListOperationsResponse' }),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const VersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        epoch: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Used to correct mistakes in the version numbering scheme.'),
        ),
        fullName: v.pipe(
          v.string(),
          v.description(
            'Human readable version string. This string is of the form :- and is only set when kind is NORMAL.',
          ),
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

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/)',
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

export const PackageOccurrenceSchema = v.pipe(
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
    v.description('Details on how a particular software package was installed on a system.'),
  ),
  v.metadata({ ref: 'PackageOccurrence' }),
)

export type PackageOccurrence = v.InferOutput<typeof PackageOccurrenceSchema>

export const UpgradeDistributionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        classification: v.pipe(
          v.string(),
          v.description(
            'The operating system classification of this Upgrade, as specified by the upstream operating system upgrade feed. For Windows the classification is one of the category_ids listed at https://docs.microsoft.com/en-us/previous-versions/windows/desktop/ff357803(v=vs.85)',
          ),
        ),
        cpeUri: v.pipe(
          v.string(),
          v.description(
            'Required - The specific operating system this metadata applies to. See https://cpe.mitre.org/specification/.',
          ),
        ),
        cve: v.pipe(v.array(v.string()), v.description('The cve tied to this Upgrade.')),
        severity: v.pipe(
          v.string(),
          v.description('The severity as specified by the upstream operating system.'),
        ),
      }),
    ),
    v.description(
      'The Upgrade Distribution represents metadata about the Upgrade for each operating system (CPE). Some distributions have additional metadata around updates, classifying them into various categories and severities.',
    ),
  ),
  v.metadata({ ref: 'UpgradeDistribution' }),
)

export type UpgradeDistribution = v.InferOutput<typeof UpgradeDistributionSchema>

export const WindowsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        categories: v.pipe(
          v.array(CategorySchema),
          v.description('The list of categories to which the update belongs.'),
        ),
        description: v.pipe(v.string(), v.description('The localized description of the update.')),
        identity: v.pipe(
          IdentitySchema,
          v.description('Required - The unique identifier for the update.'),
        ),
        kbArticleIds: v.pipe(
          v.array(v.string()),
          v.description(
            'The Microsoft Knowledge Base article IDs that are associated with the update.',
          ),
        ),
        lastPublishedTimestamp: v.pipe(
          v.string(),
          v.description('The last published timestamp of the update.'),
        ),
        supportUrl: v.pipe(
          v.string(),
          v.description('The hyperlink to the support information for the update.'),
        ),
        title: v.pipe(v.string(), v.description('The localized title of the update.')),
      }),
    ),
    v.description(
      'Windows Update represents the metadata about the update for the Windows operating system. The fields in this message come from the Windows Update API documented at https://docs.microsoft.com/en-us/windows/win32/api/wuapi/nn-wuapi-iupdate.',
    ),
  ),
  v.metadata({ ref: 'WindowsUpdate' }),
)

export type WindowsUpdate = v.InferOutput<typeof WindowsUpdateSchema>

export const UpgradeOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        distribution: v.pipe(
          UpgradeDistributionSchema,
          v.description(
            'Metadata about the upgrade for available for the specific operating system for the resource_url. This allows efficient filtering, as well as making it easier to use the occurrence.',
          ),
        ),
        package: v.pipe(
          v.string(),
          v.description('Required for non-Windows OS. The package this Upgrade is for.'),
        ),
        parsedVersion: v.pipe(
          VersionSchema,
          v.description(
            'Required for non-Windows OS. The version of the package in a machine + human readable form.',
          ),
        ),
        windowsUpdate: v.pipe(
          WindowsUpdateSchema,
          v.description(
            'Required for Windows OS. Represents the metadata about the Windows update.',
          ),
        ),
      }),
    ),
    v.description(
      'An Upgrade Occurrence represents that a specific resource_url could install a specific upgrade. This presence is supplied via local sources (i.e. it is present in the mirror and the running system has noticed its availability). For Windows, both distribution and windows_update contain information for the Windows update.',
    ),
  ),
  v.metadata({ ref: 'UpgradeOccurrence' }),
)

export type UpgradeOccurrence = v.InferOutput<typeof UpgradeOccurrenceSchema>

export const PackageIssueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        affectedCpeUri: v.pipe(
          v.string(),
          v.description(
            'Required. The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was found in.',
          ),
        ),
        affectedPackage: v.pipe(
          v.string(),
          v.description('Required. The package this vulnerability was found in.'),
        ),
        affectedVersion: v.pipe(
          VersionSchema,
          v.description(
            'Required. The version of the package that is installed on the resource affected by this vulnerability.',
          ),
        ),
        effectiveSeverity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description(
            'Output only. The distro or language system assigned severity for this vulnerability when that is available and note provider assigned severity when it is not available.',
          ),
          v.metadata({ readOnly: true }),
        ),
        fileLocation: v.pipe(
          v.array(GrafeasV1FileLocationSchema),
          v.description('The location at which this package was found.'),
        ),
        fixAvailable: v.pipe(
          v.boolean(),
          v.description('Output only. Whether a fix is available for this package.'),
        ),
        fixedCpeUri: v.pipe(
          v.string(),
          v.description(
            'The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was fixed in. It is possible for this to be different from the affected_cpe_uri.',
          ),
        ),
        fixedPackage: v.pipe(
          v.string(),
          v.description(
            'The package this vulnerability was fixed in. It is possible for this to be different from the affected_package.',
          ),
        ),
        fixedVersion: v.pipe(
          VersionSchema,
          v.description(
            'Required. The version of the package this vulnerability was fixed in. Setting this to VersionKind.MAXIMUM means no fix is yet available.',
          ),
        ),
        packageType: v.pipe(v.string(), v.description('The type of package (e.g. OS, MAVEN, GO).')),
      }),
    ),
    v.description(
      'A detail for a distro and package this vulnerability occurrence was found in and its associated fix (if one is available).',
    ),
  ),
  v.metadata({ ref: 'PackageIssue' }),
)

export type PackageIssue = v.InferOutput<typeof PackageIssueSchema>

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

export const VulnerabilityOccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cvssScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0 - 10 where 0 indicates low severity and 10 indicates high severity.',
          ),
        ),
        cvssV2: v.pipe(CVSSSchema, v.description('The cvss v2 score for the vulnerability.')),
        cvssVersion: v.pipe(
          v.picklist(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']),
          v.description('Output only. CVSS version used to populate cvss_score and severity.'),
        ),
        cvssv3: v.pipe(CVSSSchema, v.description('The cvss v3 score for the vulnerability.')),
        effectiveSeverity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
          v.description(
            'The distro assigned severity for this vulnerability when it is available, otherwise this is the note provider assigned severity. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
          ),
        ),
        fixAvailable: v.pipe(
          v.boolean(),
          v.description(
            'Output only. Whether at least one of the affected packages has a fix available.',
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
          v.description('Output only. The note provider assigned severity of this vulnerability.'),
        ),
        shortDescription: v.pipe(
          v.string(),
          v.description('Output only. A one sentence description of this vulnerability.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
          ),
        ),
        vexAssessment: VexAssessmentSchema,
      }),
    ),
    v.description('An occurrence of a severity vulnerability on a resource.'),
  ),
  v.metadata({ ref: 'VulnerabilityOccurrence' }),
)

export type VulnerabilityOccurrence = v.InferOutput<typeof VulnerabilityOccurrenceSchema>

export const OccurrenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attestation: v.pipe(
          AttestationOccurrenceSchema,
          v.description('Describes an attestation of an artifact.'),
        ),
        build: v.pipe(BuildOccurrenceSchema, v.description('Describes a verifiable build.')),
        compliance: v.pipe(
          ComplianceOccurrenceSchema,
          v.description('Describes a compliance violation on a linked resource.'),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('Output only. The time this occurrence was created.'),
        ),
        deployment: v.pipe(
          DeploymentOccurrenceSchema,
          v.description('Describes the deployment of an artifact on a runtime.'),
        ),
        discovery: v.pipe(
          DiscoveryOccurrenceSchema,
          v.description('Describes when a resource was discovered.'),
        ),
        dsseAttestation: v.pipe(
          DSSEAttestationOccurrenceSchema,
          v.description('Describes an attestation of an artifact using dsse.'),
        ),
        envelope: v.pipe(
          EnvelopeSchema,
          v.description('https://github.com/secure-systems-lab/dsse'),
        ),
        image: v.pipe(
          ImageOccurrenceSchema,
          v.description(
            'Describes how this resource derives from the basis in the associated note.',
          ),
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
            'UPGRADE',
            'COMPLIANCE',
            'DSSE_ATTESTATION',
            'VULNERABILITY_ASSESSMENT',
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
        package: v.pipe(
          PackageOccurrenceSchema,
          v.description('Describes the installation of a package on the linked resource.'),
        ),
        remediation: v.pipe(
          v.string(),
          v.description('A description of actions that can be taken to remedy the note.'),
        ),
        resourceUri: v.pipe(
          v.string(),
          v.description(
            'Required. Immutable. A URI that represents the resource for which the occurrence applies. For example, `https://gcr.io/project/image@sha256:123abc` for a Docker image.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time this occurrence was last updated.'),
        ),
        upgrade: v.pipe(
          UpgradeOccurrenceSchema,
          v.description('Describes an available package upgrade on the linked resource.'),
        ),
        vulnerability: v.pipe(
          VulnerabilityOccurrenceSchema,
          v.description('Describes a security vulnerability.'),
        ),
      }),
    ),
    v.description('An instance of an analysis type that has been found on a resource.'),
  ),
  v.metadata({ ref: 'Occurrence' }),
)

export type Occurrence = v.InferOutput<typeof OccurrenceSchema>

export const ListVulnerabilitiesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A page token that can be used in a subsequent call to ListVulnerabilities to continue retrieving results.',
          ),
        ),
        occurrences: v.pipe(
          v.array(OccurrenceSchema),
          v.description('The list of Vulnerability Occurrences resulting from a scan.'),
        ),
      }),
    ),
    v.description(
      'ListVulnerabilitiesResponse contains a single page of vulnerabilities resulting from a scan.',
    ),
  ),
  v.metadata({ ref: 'ListVulnerabilitiesResponse' }),
)

export type ListVulnerabilitiesResponse = v.InferOutput<typeof ListVulnerabilitiesResponseSchema>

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
