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

export const AnalyzePackagesMetadataSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'When the scan was created.' })),
    resourceUri: Type.Optional(
      Type.String({ description: 'The resource URI of the container image being scanned.' }),
    ),
  },
  {
    ref: 'AnalyzePackagesMetadata',
    description:
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
  },
)

export type AnalyzePackagesMetadata = Static<typeof AnalyzePackagesMetadataSchema>

export const AnalyzePackagesMetadataV1Schema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'When the scan was created.' })),
    resourceUri: Type.Optional(
      Type.String({ description: 'The resource URI of the container image being scanned.' }),
    ),
  },
  {
    ref: 'AnalyzePackagesMetadataV1',
    description:
      'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
  },
)

export type AnalyzePackagesMetadataV1 = Static<typeof AnalyzePackagesMetadataV1Schema>

export const BinarySchema = Type.Object(
  { name: Type.Optional(Type.String()), version: Type.Optional(Type.String()) },
  { ref: 'Binary' },
)

export type Binary = Static<typeof BinarySchema>

export const LanguagePackageDependencySchema = Type.Object(
  { package: Type.Optional(Type.String()), version: Type.Optional(Type.String()) },
  {
    ref: 'LanguagePackageDependency',
    description:
      "Indicates a language package available between this package and the customer's resource artifact.",
  },
)

export type LanguagePackageDependency = Static<typeof LanguagePackageDependencySchema>

export const FileLocationSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.String({
        description:
          'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
      }),
    ),
  },
  { ref: 'FileLocation', description: 'Indicates the location at which a package was found.' },
)

export type FileLocation = Static<typeof FileLocationSchema>

export const MaintainerSchema = Type.Object(
  { kind: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
  { ref: 'Maintainer' },
)

export type Maintainer = Static<typeof MaintainerSchema>

export const PackageDataSchema = Type.Object(
  {
    architecture: Type.Optional(Type.String({ description: 'The architecture of the package.' })),
    binary: Type.Optional(BinarySchema),
    cpeUri: Type.Optional(
      Type.String({
        description:
          'The cpe_uri in [cpe format] (https://cpe.mitre.org/specification/) in which the vulnerability may manifest. Examples include distro or storage location for vulnerable jar.',
      }),
    ),
    dependencyChain: Type.Optional(
      Type.Array(LanguagePackageDependencySchema, {
        description:
          "The dependency chain between this package and the user's artifact. List in order from the customer's package under review first, to the current package last. Inclusive of the original package and the current package.",
      }),
    ),
    fileLocation: Type.Optional(
      Type.Array(FileLocationSchema, { description: 'The path to the jar file / go binary file.' }),
    ),
    hashDigest: Type.Optional(
      Type.String({
        description:
          'HashDigest stores the SHA512 hash digest of the jar file if the package is of type Maven. This field will be unset for non Maven packages.',
      }),
    ),
    maintainer: Type.Optional(MaintainerSchema),
    os: Type.Optional(
      Type.String({
        description:
          'The OS affected by a vulnerability Used to generate the cpe_uri for OS packages',
      }),
    ),
    osVersion: Type.Optional(
      Type.String({
        description: 'The version of the OS Used to generate the cpe_uri for OS packages',
      }),
    ),
    package: Type.Optional(
      Type.String({ description: 'The package being analysed for vulnerabilities' }),
    ),
    packageType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PACKAGE_TYPE_UNSPECIFIED'),
          Type.Literal('OS'),
          Type.Literal('MAVEN'),
          Type.Literal('GO'),
          Type.Literal('GO_STDLIB'),
          Type.Literal('PYPI'),
          Type.Literal('NPM'),
        ],
        { description: 'The type of package: os, maven, go, etc.' },
      ),
    ),
    patchedCve: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'CVEs that this package is no longer vulnerable to go/drydock-dd-custom-binary-scanning',
      }),
    ),
    unused: Type.Optional(Type.String()),
    version: Type.Optional(
      Type.String({ description: 'The version of the package being analysed' }),
    ),
  },
  { ref: 'PackageData' },
)

export type PackageData = Static<typeof PackageDataSchema>

export const AnalyzePackagesRequestSchema = Type.Object(
  {
    packages: Type.Optional(
      Type.Array(PackageDataSchema, { description: 'The packages to analyze.' }),
    ),
    resourceUri: Type.Optional(
      Type.String({
        description: 'Required. The resource URI of the container image being scanned.',
      }),
    ),
  },
  {
    ref: 'AnalyzePackagesRequest',
    description:
      'AnalyzePackagesRequest is the request to analyze a list of packages and create Vulnerability Occurrences for it.',
  },
)

export type AnalyzePackagesRequest = Static<typeof AnalyzePackagesRequestSchema>

export const AnalyzePackagesResponseSchema = Type.Object(
  {
    scan: Type.Optional(
      Type.String({
        description: 'The name of the scan resource created by this successful scan.',
      }),
    ),
  },
  {
    ref: 'AnalyzePackagesResponse',
    description:
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
  },
)

export type AnalyzePackagesResponse = Static<typeof AnalyzePackagesResponseSchema>

export const AnalyzePackagesResponseV1Schema = Type.Object(
  {
    scan: Type.Optional(
      Type.String({
        description: 'The name of the scan resource created by this successful scan.',
      }),
    ),
  },
  {
    ref: 'AnalyzePackagesResponseV1',
    description:
      'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
  },
)

export type AnalyzePackagesResponseV1 = Static<typeof AnalyzePackagesResponseV1Schema>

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

export const BuilderConfigSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'BuilderConfig' },
)

export type BuilderConfig = Static<typeof BuilderConfigSchema>

export const CompletenessSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
      }),
    ),
    environment: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that recipe.environment is claimed to be complete.',
      }),
    ),
    materials: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
      }),
    ),
  },
  {
    ref: 'Completeness',
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export type Completeness = Static<typeof CompletenessSchema>

export const MetadataSchema = Type.Object(
  {
    buildFinishedOn: Type.Optional(
      Type.String({ description: 'The timestamp of when the build completed.' }),
    ),
    buildInvocationId: Type.Optional(
      Type.String({
        description:
          'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
      }),
    ),
    buildStartedOn: Type.Optional(
      Type.String({ description: 'The timestamp of when the build started.' }),
    ),
    completeness: Type.Optional(CompletenessSchema),
    reproducible: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
      }),
    ),
  },
  { ref: 'Metadata', description: 'Other properties of the build.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const RecipeSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Since the arguments field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
        },
      ),
    ),
    definedInMaterial: Type.Optional(
      Type.String({
        description:
          'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
      }),
    ),
    entryPoint: Type.Optional(
      Type.String({
        description:
          'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
      }),
    ),
    environment: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Since the environment field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
        },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
      }),
    ),
  },
  {
    ref: 'Recipe',
    description:
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
  },
)

export type Recipe = Static<typeof RecipeSchema>

export const InTotoProvenanceSchema = Type.Object(
  {
    builderConfig: Type.Optional(BuilderConfigSchema),
    materials: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    recipe: Type.Optional(RecipeSchema),
  },
  { ref: 'InTotoProvenance' },
)

export type InTotoProvenance = Static<typeof InTotoProvenanceSchema>

export const SlsaBuilderSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'SlsaBuilder' },
)

export type SlsaBuilder = Static<typeof SlsaBuilderSchema>

export const MaterialSchema = Type.Object(
  {
    digest: Type.Optional(Type.Record(Type.String(), Type.String())),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'Material' },
)

export type Material = Static<typeof MaterialSchema>

export const SlsaCompletenessSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
      }),
    ),
    environment: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that recipe.environment is claimed to be complete.',
      }),
    ),
    materials: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
      }),
    ),
  },
  {
    ref: 'SlsaCompleteness',
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export type SlsaCompleteness = Static<typeof SlsaCompletenessSchema>

export const SlsaMetadataSchema = Type.Object(
  {
    buildFinishedOn: Type.Optional(
      Type.String({ description: 'The timestamp of when the build completed.' }),
    ),
    buildInvocationId: Type.Optional(
      Type.String({
        description:
          'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
      }),
    ),
    buildStartedOn: Type.Optional(
      Type.String({ description: 'The timestamp of when the build started.' }),
    ),
    completeness: Type.Optional(SlsaCompletenessSchema),
    reproducible: Type.Optional(
      Type.Boolean({
        description:
          'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
      }),
    ),
  },
  { ref: 'SlsaMetadata', description: 'Other properties of the build.' },
)

export type SlsaMetadata = Static<typeof SlsaMetadataSchema>

export const SlsaRecipeSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Depending on the recipe Type, the structure may be different.',
        },
      ),
    ),
    definedInMaterial: Type.Optional(
      Type.String({
        description:
          'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
      }),
    ),
    entryPoint: Type.Optional(
      Type.String({
        description:
          'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
      }),
    ),
    environment: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Depending on the recipe Type, the structure may be different.',
        },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
      }),
    ),
  },
  {
    ref: 'SlsaRecipe',
    description:
      'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
  },
)

export type SlsaRecipe = Static<typeof SlsaRecipeSchema>

export const SlsaProvenanceSchema = Type.Object(
  {
    builder: Type.Optional(SlsaBuilderSchema),
    materials: Type.Optional(
      Type.Array(MaterialSchema, {
        description:
          'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
      }),
    ),
    metadata: Type.Optional(SlsaMetadataSchema),
    recipe: Type.Optional(SlsaRecipeSchema),
  },
  { ref: 'SlsaProvenance' },
)

export type SlsaProvenance = Static<typeof SlsaProvenanceSchema>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder',
    description:
      'Identifies the entity that executed the recipe, which is trusted to have correctly performed the operation and populated this provenance.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema = Type.Object(
  {
    digest: Type.Optional(Type.Record(Type.String(), Type.String())),
    entryPoint: Type.Optional(Type.String()),
    uri: Type.Optional(Type.String()),
  },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource',
    description:
      'Describes where the config file that kicked off the build came from. This is effectively a pointer to the source where buildConfig came from.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema = Type.Object(
  {
    configSource: Type.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema),
    environment: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
    ),
  },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation',
    description: 'Identifies the event that kicked off the build.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema = Type.Object(
  {
    digest: Type.Optional(Type.Record(Type.String(), Type.String())),
    uri: Type.Optional(Type.String()),
  },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial',
    description:
      'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema = Type.Object(
  {
    environment: Type.Optional(Type.Boolean()),
    materials: Type.Optional(Type.Boolean()),
    parameters: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness',
    description: 'Indicates that the builder claims certain fields in this message to be complete.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema = Type.Object(
  {
    buildFinishedOn: Type.Optional(Type.String()),
    buildInvocationId: Type.Optional(Type.String()),
    buildStartedOn: Type.Optional(Type.String()),
    completeness: Type.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema),
    reproducible: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata',
    description: 'Other properties of the build.',
  },
)

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata = Static<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema
>

export const SlsaProvenanceZeroTwoSchema = Type.Object(
  {
    buildConfig: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' })),
    ),
    buildType: Type.Optional(Type.String()),
    builder: Type.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema),
    invocation: Type.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema),
    materials: Type.Optional(Type.Array(GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema)),
    metadata: Type.Optional(GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema),
  },
  {
    ref: 'SlsaProvenanceZeroTwo',
    description: 'See full explanation of fields at slsa.dev/provenance/v0.2.',
  },
)

export type SlsaProvenanceZeroTwo = Static<typeof SlsaProvenanceZeroTwoSchema>

export const SubjectSchema = Type.Object(
  {
    digest: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
      }),
    ),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Subject' },
)

export type Subject = Static<typeof SubjectSchema>

export const InTotoStatementSchema = Type.Object(
  {
    _type: Type.Optional(
      Type.String({ description: 'Always `https://in-toto.io/Statement/v0.1`.' }),
    ),
    predicateType: Type.Optional(
      Type.String({ description: '`https://slsa.dev/provenance/v0.1` for SlsaProvenance.' }),
    ),
    provenance: Type.Optional(InTotoProvenanceSchema),
    slsaProvenance: Type.Optional(SlsaProvenanceSchema),
    slsaProvenanceZeroTwo: Type.Optional(SlsaProvenanceZeroTwoSchema),
    subject: Type.Optional(Type.Array(SubjectSchema)),
  },
  {
    ref: 'InTotoStatement',
    description:
      'Spec defined at https://github.com/in-toto/attestation/tree/main/spec#statement The serialized InTotoStatement will be stored as Envelope.payload. Envelope.payloadType is always "application/vnd.in-toto+json".',
  },
)

export type InTotoStatement = Static<typeof InTotoStatementSchema>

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
      Type.String({
        description: 'Required. The type of hash that was performed, e.g. "SHA-256".',
      }),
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

export const BuildOccurrenceSchema = Type.Object(
  {
    intotoProvenance: Type.Optional(InTotoProvenanceSchema),
    intotoStatement: Type.Optional(InTotoStatementSchema),
    provenance: Type.Optional(BuildProvenanceSchema),
    provenanceBytes: Type.Optional(
      Type.String({
        description:
          'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
      }),
    ),
  },
  { ref: 'BuildOccurrence', description: 'Details of a build occurrence.' },
)

export type BuildOccurrence = Static<typeof BuildOccurrenceSchema>

export const CVSSSchema = Type.Object(
  {
    attackComplexity: Type.Optional(
      Type.Union([
        Type.Literal('ATTACK_COMPLEXITY_UNSPECIFIED'),
        Type.Literal('ATTACK_COMPLEXITY_LOW'),
        Type.Literal('ATTACK_COMPLEXITY_HIGH'),
        Type.Literal('ATTACK_COMPLEXITY_MEDIUM'),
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
    authentication: Type.Optional(
      Type.Union([
        Type.Literal('AUTHENTICATION_UNSPECIFIED'),
        Type.Literal('AUTHENTICATION_MULTIPLE'),
        Type.Literal('AUTHENTICATION_SINGLE'),
        Type.Literal('AUTHENTICATION_NONE'),
      ]),
    ),
    availabilityImpact: Type.Optional(
      Type.Union([
        Type.Literal('IMPACT_UNSPECIFIED'),
        Type.Literal('IMPACT_HIGH'),
        Type.Literal('IMPACT_LOW'),
        Type.Literal('IMPACT_NONE'),
        Type.Literal('IMPACT_PARTIAL'),
        Type.Literal('IMPACT_COMPLETE'),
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
        Type.Literal('IMPACT_PARTIAL'),
        Type.Literal('IMPACT_COMPLETE'),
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
        Type.Literal('IMPACT_PARTIAL'),
        Type.Literal('IMPACT_COMPLETE'),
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
    ref: 'CVSS',
    description:
      'Common Vulnerability Scoring System. For details, see https://www.first.org/cvss/specification-document This is a message we will try to use for storing various versions of CVSS rather than making a separate proto for storing a specific version.',
  },
)

export type CVSS = Static<typeof CVSSSchema>

export const CategorySchema = Type.Object(
  {
    categoryId: Type.Optional(Type.String({ description: 'The identifier of the category.' })),
    name: Type.Optional(Type.String({ description: 'The localized name of the category.' })),
  },
  { ref: 'Category', description: 'The category to which the update belongs.' },
)

export type Category = Static<typeof CategorySchema>

export const NonCompliantFileSchema = Type.Object(
  {
    displayCommand: Type.Optional(
      Type.String({ description: 'Command to display the non-compliant files.' }),
    ),
    path: Type.Optional(Type.String({ description: 'Empty if `display_command` is set.' })),
    reason: Type.Optional(
      Type.String({ description: 'Explains why a file is non compliant for a CIS check.' }),
    ),
  },
  {
    ref: 'NonCompliantFile',
    description:
      "Details about files that caused a compliance check to fail. display_command is a single command that can be used to display a list of non compliant files. When there is no such command, we can also iterate a list of non compliant file using 'path'.",
  },
)

export type NonCompliantFile = Static<typeof NonCompliantFileSchema>

export const ComplianceOccurrenceSchema = Type.Object(
  {
    nonComplianceReason: Type.Optional(Type.String()),
    nonCompliantFiles: Type.Optional(Type.Array(NonCompliantFileSchema)),
  },
  {
    ref: 'ComplianceOccurrence',
    description:
      'An indication that the compliance checks in the associated ComplianceNote were not satisfied for particular resources or a specified reason.',
  },
)

export type ComplianceOccurrence = Static<typeof ComplianceOccurrenceSchema>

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

export const DSSEAttestationOccurrenceSchema = Type.Object(
  { envelope: Type.Optional(EnvelopeSchema), statement: Type.Optional(InTotoStatementSchema) },
  {
    ref: 'DSSEAttestationOccurrence',
    description:
      'Deprecated. Prefer to use a regular Occurrence, and populate the Envelope at the top level of the Occurrence.',
  },
)

export type DSSEAttestationOccurrence = Static<typeof DSSEAttestationOccurrenceSchema>

export const DeploymentOccurrenceSchema = Type.Object(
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
    ref: 'DeploymentOccurrence',
    description: 'The period during which some deployable was active in a runtime.',
  },
)

export type DeploymentOccurrence = Static<typeof DeploymentOccurrenceSchema>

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

export const DiscoveryOccurrenceSchema = Type.Object(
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
    archiveTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time occurrences related to this discovery occurrence were archived.',
        readOnly: true,
      }),
    ),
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
    cpe: Type.Optional(Type.String({ description: 'The CPE of the resource being scanned.' })),
    lastScanTime: Type.Optional(
      Type.String({ description: 'The last time this resource was scanned.' }),
    ),
  },
  {
    ref: 'DiscoveryOccurrence',
    description: 'Provides information about the analysis status of a discovered resource.',
  },
)

export type DiscoveryOccurrence = Static<typeof DiscoveryOccurrenceSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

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

export const GrafeasV1FileLocationSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.String({
        description:
          'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
      }),
    ),
  },
  {
    ref: 'GrafeasV1FileLocation',
    description: 'Indicates the location at which a package was found.',
  },
)

export type GrafeasV1FileLocation = Static<typeof GrafeasV1FileLocationSchema>

export const IdentitySchema = Type.Object(
  {
    revision: Type.Optional(Type.Integer({ description: 'The revision number of the update.' })),
    updateId: Type.Optional(
      Type.String({ description: 'The revision independent identifier of the update.' }),
    ),
  },
  { ref: 'Identity', description: 'The unique identifier of the update.' },
)

export type Identity = Static<typeof IdentitySchema>

export const LayerSchema = Type.Object(
  {
    arguments: Type.Optional(
      Type.String({ description: 'The recovered arguments to the Dockerfile directive.' }),
    ),
    directive: Type.Optional(
      Type.String({
        description:
          'Required. The recovered Dockerfile directive used to construct this layer. See https://docs.docker.com/engine/reference/builder/ for more information.',
      }),
    ),
  },
  { ref: 'Layer', description: 'Layer holds metadata specific to a layer of a Docker image.' },
)

export type Layer = Static<typeof LayerSchema>

export const ImageOccurrenceSchema = Type.Object(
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
    ref: 'ImageOccurrence',
    description:
      'Details of the derived image portion of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
  },
)

export type ImageOccurrence = Static<typeof ImageOccurrenceSchema>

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

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const VersionSchema = Type.Object(
  {
    epoch: Type.Optional(
      Type.Integer({ description: 'Used to correct mistakes in the version numbering scheme.' }),
    ),
    fullName: Type.Optional(
      Type.String({
        description:
          'Human readable version string. This string is of the form :- and is only set when kind is NORMAL.',
      }),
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

export const LocationSchema = Type.Object(
  {
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/)',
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

export const PackageOccurrenceSchema = Type.Object(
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
    ref: 'PackageOccurrence',
    description: 'Details on how a particular software package was installed on a system.',
  },
)

export type PackageOccurrence = Static<typeof PackageOccurrenceSchema>

export const UpgradeDistributionSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.String({
        description:
          'The operating system classification of this Upgrade, as specified by the upstream operating system upgrade feed. For Windows the classification is one of the category_ids listed at https://docs.microsoft.com/en-us/previous-versions/windows/desktop/ff357803(v=vs.85)',
      }),
    ),
    cpeUri: Type.Optional(
      Type.String({
        description:
          'Required - The specific operating system this metadata applies to. See https://cpe.mitre.org/specification/.',
      }),
    ),
    cve: Type.Optional(Type.Array(Type.String(), { description: 'The cve tied to this Upgrade.' })),
    severity: Type.Optional(
      Type.String({ description: 'The severity as specified by the upstream operating system.' }),
    ),
  },
  {
    ref: 'UpgradeDistribution',
    description:
      'The Upgrade Distribution represents metadata about the Upgrade for each operating system (CPE). Some distributions have additional metadata around updates, classifying them into various categories and severities.',
  },
)

export type UpgradeDistribution = Static<typeof UpgradeDistributionSchema>

export const WindowsUpdateSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(CategorySchema, {
        description: 'The list of categories to which the update belongs.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The localized description of the update.' }),
    ),
    identity: Type.Optional(IdentitySchema),
    kbArticleIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Microsoft Knowledge Base article IDs that are associated with the update.',
      }),
    ),
    lastPublishedTimestamp: Type.Optional(
      Type.String({ description: 'The last published timestamp of the update.' }),
    ),
    supportUrl: Type.Optional(
      Type.String({ description: 'The hyperlink to the support information for the update.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The localized title of the update.' })),
  },
  {
    ref: 'WindowsUpdate',
    description:
      'Windows Update represents the metadata about the update for the Windows operating system. The fields in this message come from the Windows Update API documented at https://docs.microsoft.com/en-us/windows/win32/api/wuapi/nn-wuapi-iupdate.',
  },
)

export type WindowsUpdate = Static<typeof WindowsUpdateSchema>

export const UpgradeOccurrenceSchema = Type.Object(
  {
    distribution: Type.Optional(UpgradeDistributionSchema),
    package: Type.Optional(
      Type.String({ description: 'Required for non-Windows OS. The package this Upgrade is for.' }),
    ),
    parsedVersion: Type.Optional(VersionSchema),
    windowsUpdate: Type.Optional(WindowsUpdateSchema),
  },
  {
    ref: 'UpgradeOccurrence',
    description:
      'An Upgrade Occurrence represents that a specific resource_url could install a specific upgrade. This presence is supplied via local sources (i.e. it is present in the mirror and the running system has noticed its availability). For Windows, both distribution and windows_update contain information for the Windows update.',
  },
)

export type UpgradeOccurrence = Static<typeof UpgradeOccurrenceSchema>

export const PackageIssueSchema = Type.Object(
  {
    affectedCpeUri: Type.Optional(
      Type.String({
        description:
          'Required. The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was found in.',
      }),
    ),
    affectedPackage: Type.Optional(
      Type.String({ description: 'Required. The package this vulnerability was found in.' }),
    ),
    affectedVersion: Type.Optional(VersionSchema),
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
    fileLocation: Type.Optional(
      Type.Array(GrafeasV1FileLocationSchema, {
        description: 'The location at which this package was found.',
      }),
    ),
    fixAvailable: Type.Optional(
      Type.Boolean({ description: 'Output only. Whether a fix is available for this package.' }),
    ),
    fixedCpeUri: Type.Optional(
      Type.String({
        description:
          'The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was fixed in. It is possible for this to be different from the affected_cpe_uri.',
      }),
    ),
    fixedPackage: Type.Optional(
      Type.String({
        description:
          'The package this vulnerability was fixed in. It is possible for this to be different from the affected_package.',
      }),
    ),
    fixedVersion: Type.Optional(VersionSchema),
    packageType: Type.Optional(
      Type.String({ description: 'The type of package (e.g. OS, MAVEN, GO).' }),
    ),
  },
  {
    ref: 'PackageIssue',
    description:
      'A detail for a distro and package this vulnerability occurrence was found in and its associated fix (if one is available).',
  },
)

export type PackageIssue = Static<typeof PackageIssueSchema>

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

export const VulnerabilityOccurrenceSchema = Type.Object(
  {
    cvssScore: Type.Optional(
      Type.Number({
        description:
          'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0 - 10 where 0 indicates low severity and 10 indicates high severity.',
      }),
    ),
    cvssV2: Type.Optional(CVSSSchema),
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
    cvssv3: Type.Optional(CVSSSchema),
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
            'The distro assigned severity for this vulnerability when it is available, otherwise this is the note provider assigned severity. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
        },
      ),
    ),
    fixAvailable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether at least one of the affected packages has a fix available.',
      }),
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
        { description: 'Output only. The note provider assigned severity of this vulnerability.' },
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
          'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
      }),
    ),
    vexAssessment: Type.Optional(VexAssessmentSchema),
  },
  {
    ref: 'VulnerabilityOccurrence',
    description: 'An occurrence of a severity vulnerability on a resource.',
  },
)

export type VulnerabilityOccurrence = Static<typeof VulnerabilityOccurrenceSchema>

export const OccurrenceSchema = Type.Object(
  {
    attestation: Type.Optional(AttestationOccurrenceSchema),
    build: Type.Optional(BuildOccurrenceSchema),
    compliance: Type.Optional(ComplianceOccurrenceSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time this occurrence was created.' }),
    ),
    deployment: Type.Optional(DeploymentOccurrenceSchema),
    discovery: Type.Optional(DiscoveryOccurrenceSchema),
    dsseAttestation: Type.Optional(DSSEAttestationOccurrenceSchema),
    envelope: Type.Optional(EnvelopeSchema),
    image: Type.Optional(ImageOccurrenceSchema),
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
          Type.Literal('UPGRADE'),
          Type.Literal('COMPLIANCE'),
          Type.Literal('DSSE_ATTESTATION'),
          Type.Literal('VULNERABILITY_ASSESSMENT'),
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
    package: Type.Optional(PackageOccurrenceSchema),
    remediation: Type.Optional(
      Type.String({
        description: 'A description of actions that can be taken to remedy the note.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. A URI that represents the resource for which the occurrence applies. For example, `https://gcr.io/project/image@sha256:123abc` for a Docker image.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time this occurrence was last updated.' }),
    ),
    upgrade: Type.Optional(UpgradeOccurrenceSchema),
    vulnerability: Type.Optional(VulnerabilityOccurrenceSchema),
  },
  {
    ref: 'Occurrence',
    description: 'An instance of an analysis type that has been found on a resource.',
  },
)

export type Occurrence = Static<typeof OccurrenceSchema>

export const ListVulnerabilitiesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A page token that can be used in a subsequent call to ListVulnerabilities to continue retrieving results.',
      }),
    ),
    occurrences: Type.Optional(
      Type.Array(OccurrenceSchema, {
        description: 'The list of Vulnerability Occurrences resulting from a scan.',
      }),
    ),
  },
  {
    ref: 'ListVulnerabilitiesResponse',
    description:
      'ListVulnerabilitiesResponse contains a single page of vulnerabilities resulting from a scan.',
  },
)

export type ListVulnerabilitiesResponse = Static<typeof ListVulnerabilitiesResponseSchema>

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
