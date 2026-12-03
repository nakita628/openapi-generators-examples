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

export const AnalyzePackagesMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the scan was created.' }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource URI of the container image being scanned.',
    }),
  ),
}).annotate({
  description: 'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
})

export type AnalyzePackagesMetadata = Schema.Schema.Type<typeof AnalyzePackagesMetadataSchema>

export const AnalyzePackagesMetadataV1Schema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the scan was created.' }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource URI of the container image being scanned.',
    }),
  ),
}).annotate({
  description: 'AnalyzePackagesMetadata contains metadata for an active scan of a container image.',
})

export type AnalyzePackagesMetadataV1 = Schema.Schema.Type<typeof AnalyzePackagesMetadataV1Schema>

export const BinarySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type Binary = Schema.Schema.Type<typeof BinarySchema>

export const LanguagePackageDependencySchema = Schema.Struct({
  package: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "Indicates a language package available between this package and the customer's resource artifact.",
})

export type LanguagePackageDependency = Schema.Schema.Type<typeof LanguagePackageDependencySchema>

export const FileLocationSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
    }),
  ),
}).annotate({ description: 'Indicates the location at which a package was found.' })

export type FileLocation = Schema.Schema.Type<typeof FileLocationSchema>

export const MaintainerSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type Maintainer = Schema.Schema.Type<typeof MaintainerSchema>

export const PackageDataSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.String.annotate({ description: 'The architecture of the package.' }),
  ),
  binary: Schema.optionalKey(
    BinarySchema.annotate({
      description:
        "The binary package. This is significant when the source is different than the binary itself. Historically if they've differed, we've stored the name of the source and its version in the package/version fields, but we should also store the binary package info, as that's what's actually installed. See b/175908657#comment15.",
    }),
  ),
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cpe_uri in [cpe format] (https://cpe.mitre.org/specification/) in which the vulnerability may manifest. Examples include distro or storage location for vulnerable jar.',
    }),
  ),
  dependencyChain: Schema.optionalKey(
    Schema.Array(LanguagePackageDependencySchema).annotate({
      description:
        "The dependency chain between this package and the user's artifact. List in order from the customer's package under review first, to the current package last. Inclusive of the original package and the current package.",
    }),
  ),
  fileLocation: Schema.optionalKey(
    Schema.Array(FileLocationSchema).annotate({
      description: 'The path to the jar file / go binary file.',
    }),
  ),
  hashDigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HashDigest stores the SHA512 hash digest of the jar file if the package is of type Maven. This field will be unset for non Maven packages.',
    }),
  ),
  maintainer: Schema.optionalKey(
    MaintainerSchema.annotate({ description: 'The maintainer of the package.' }),
  ),
  os: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The OS affected by a vulnerability Used to generate the cpe_uri for OS packages',
    }),
  ),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the OS Used to generate the cpe_uri for OS packages',
    }),
  ),
  package: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package being analysed for vulnerabilities' }),
  ),
  packageType: Schema.optionalKey(
    Schema.Literals([
      'PACKAGE_TYPE_UNSPECIFIED',
      'OS',
      'MAVEN',
      'GO',
      'GO_STDLIB',
      'PYPI',
      'NPM',
    ]).annotate({ description: 'The type of package: os, maven, go, etc.' }),
  ),
  patchedCve: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'CVEs that this package is no longer vulnerable to go/drydock-dd-custom-binary-scanning',
    }),
  ),
  unused: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the package being analysed' }),
  ),
})

export type PackageData = Schema.Schema.Type<typeof PackageDataSchema>

export const AnalyzePackagesRequestSchema = Schema.Struct({
  packages: Schema.optionalKey(
    Schema.Array(PackageDataSchema).annotate({ description: 'The packages to analyze.' }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The resource URI of the container image being scanned.',
    }),
  ),
}).annotate({
  description:
    'AnalyzePackagesRequest is the request to analyze a list of packages and create Vulnerability Occurrences for it.',
})

export type AnalyzePackagesRequest = Schema.Schema.Type<typeof AnalyzePackagesRequestSchema>

export const AnalyzePackagesResponseSchema = Schema.Struct({
  scan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the scan resource created by this successful scan.',
    }),
  ),
}).annotate({
  description:
    'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
})

export type AnalyzePackagesResponse = Schema.Schema.Type<typeof AnalyzePackagesResponseSchema>

export const AnalyzePackagesResponseV1Schema = Schema.Struct({
  scan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the scan resource created by this successful scan.',
    }),
  ),
}).annotate({
  description:
    'AnalyzePackagesResponse contains the information necessary to find results for the given scan.',
})

export type AnalyzePackagesResponseV1 = Schema.Schema.Type<typeof AnalyzePackagesResponseV1Schema>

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

export const JwtSchema = Schema.Struct({
  compactJwt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The compact encoding of a JWS, which is always three base64 encoded strings joined by periods. For details, see: https://tools.ietf.org/html/rfc7515.html#section-3.1',
    }),
  ),
})

export type Jwt = Schema.Schema.Type<typeof JwtSchema>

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

export const AttestationOccurrenceSchema = Schema.Struct({
  jwts: Schema.optionalKey(
    Schema.Array(JwtSchema).annotate({
      description:
        'One or more JWTs encoding a self-contained attestation. Each JWT encodes the payload that it verifies within the JWT itself. Verifier implementation SHOULD ignore the `serialized_payload` field when verifying these JWTs. If only JWTs are present on this AttestationOccurrence, then the `serialized_payload` SHOULD be left empty. Each JWT SHOULD encode a claim specific to the `resource_uri` of this Occurrence, but this is not validated by Grafeas metadata API implementations. The JWT itself is opaque to Grafeas.',
    }),
  ),
  serializedPayload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The serialized payload that is verified by one or more `signatures`.',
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
    'Occurrence that represents a single "attestation". The authenticity of an attestation can be verified using the attached signature. If the verifier trusts the public key of the signer, then verifying the signature is sufficient to establish trust. In this circumstance, the authority to which this attestation is attached is primarily useful for lookup (how to find this attestation if you already know the authority and artifact to be verified) and intent (for which authority this attestation was intended to sign.',
})

export type AttestationOccurrence = Schema.Schema.Type<typeof AttestationOccurrenceSchema>

export const BuilderConfigSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type BuilderConfig = Schema.Schema.Type<typeof BuilderConfigSchema>

export const CompletenessSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the builder claims that recipe.environment is claimed to be complete.',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
    }),
  ),
}).annotate({
  description: 'Indicates that the builder claims certain fields in this message to be complete.',
})

export type Completeness = Schema.Schema.Type<typeof CompletenessSchema>

export const MetadataSchema = Schema.Struct({
  buildFinishedOn: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of when the build completed.' }),
  ),
  buildInvocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
    }),
  ),
  buildStartedOn: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of when the build started.' }),
  ),
  completeness: Schema.optionalKey(
    CompletenessSchema.annotate({
      description:
        'Indicates that the builder claims certain fields in this message to be complete.',
    }),
  ),
  reproducible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
    }),
  ),
}).annotate({ description: 'Other properties of the build.' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const RecipeSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Since the arguments field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
    }),
  ),
  definedInMaterial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
    }),
  ),
  entryPoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Since the environment field can greatly vary in structure, depending on the builder and recipe type, this is of form "Any".',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
    }),
  ),
}).annotate({
  description:
    'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
})

export type Recipe = Schema.Schema.Type<typeof RecipeSchema>

export const InTotoProvenanceSchema = Schema.Struct({
  builderConfig: Schema.optionalKey(BuilderConfigSchema.annotate({ description: 'required' })),
  materials: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  recipe: Schema.optionalKey(
    RecipeSchema.annotate({
      description:
        'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
    }),
  ),
})

export type InTotoProvenance = Schema.Schema.Type<typeof InTotoProvenanceSchema>

export const SlsaBuilderSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type SlsaBuilder = Schema.Schema.Type<typeof SlsaBuilderSchema>

export const MaterialSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  uri: Schema.optionalKey(Schema.String),
})

export type Material = Schema.Schema.Type<typeof MaterialSchema>

export const SlsaCompletenessSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that recipe.arguments is complete, meaning that all external inputs are properly captured in the recipe.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the builder claims that recipe.environment is claimed to be complete.',
    }),
  ),
  materials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that materials are complete, usually through some controls to prevent network access. Sometimes called "hermetic".',
    }),
  ),
}).annotate({
  description: 'Indicates that the builder claims certain fields in this message to be complete.',
})

export type SlsaCompleteness = Schema.Schema.Type<typeof SlsaCompletenessSchema>

export const SlsaMetadataSchema = Schema.Struct({
  buildFinishedOn: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of when the build completed.' }),
  ),
  buildInvocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the particular build invocation, which can be useful for finding associated logs or other ad-hoc analysis. The value SHOULD be globally unique, per in-toto Provenance spec.',
    }),
  ),
  buildStartedOn: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of when the build started.' }),
  ),
  completeness: Schema.optionalKey(
    SlsaCompletenessSchema.annotate({
      description:
        'Indicates that the builder claims certain fields in this message to be complete.',
    }),
  ),
  reproducible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the builder claims that running the recipe on materials will produce bit-for-bit identical output.',
    }),
  ),
}).annotate({ description: 'Other properties of the build.' })

export type SlsaMetadata = Schema.Schema.Type<typeof SlsaMetadataSchema>

export const SlsaRecipeSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Collection of all external inputs that influenced the build on top of recipe.definedInMaterial and recipe.entryPoint. For example, if the recipe type were "make", then this might be the flags passed to make aside from the target, which is captured in recipe.entryPoint. Depending on the recipe Type, the structure may be different.',
    }),
  ),
  definedInMaterial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Index in materials containing the recipe steps that are not implied by recipe.type. For example, if the recipe type were "make", then this would point to the source containing the Makefile, not the make program itself. Set to -1 if the recipe doesn\'t come from a material, as zero is default unset value for int64.',
    }),
  ),
  entryPoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String identifying the entry point into the build. This is often a path to a configuration file and/or a target label within that file. The syntax and meaning are defined by recipe.type. For example, if the recipe type were "make", then this would reference the directory in which to run make as well as which target to use.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Any other builder-controlled inputs necessary for correctly evaluating the recipe. Usually only needed for reproducing the build but not evaluated as part of policy. Depending on the recipe Type, the structure may be different.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URI indicating what type of recipe was performed. It determines the meaning of recipe.entryPoint, recipe.arguments, recipe.environment, and materials.',
    }),
  ),
}).annotate({
  description:
    'Steps taken to build the artifact. For a TaskRun, typically each container corresponds to one step in the recipe.',
})

export type SlsaRecipe = Schema.Schema.Type<typeof SlsaRecipeSchema>

export const SlsaProvenanceSchema = Schema.Struct({
  builder: Schema.optionalKey(SlsaBuilderSchema.annotate({ description: 'required' })),
  materials: Schema.optionalKey(
    Schema.Array(MaterialSchema).annotate({
      description:
        'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on. This is considered to be incomplete unless metadata.completeness.materials is true. Unset or null is equivalent to empty.',
    }),
  ),
  metadata: Schema.optionalKey(SlsaMetadataSchema),
  recipe: Schema.optionalKey(
    SlsaRecipeSchema.annotate({
      description:
        'Identifies the configuration used for the build. When combined with materials, this SHOULD fully describe the build, such that re-running this recipe results in bit-for-bit identical output (if the build is reproducible). required',
    }),
  ),
})

export type SlsaProvenance = Schema.Schema.Type<typeof SlsaProvenanceSchema>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Identifies the entity that executed the recipe, which is trusted to have correctly performed the operation and populated this provenance.',
})

export type GrafeasV1SlsaProvenanceZeroTwoSlsaBuilder = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  entryPoint: Schema.optionalKey(Schema.String),
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Describes where the config file that kicked off the build came from. This is effectively a pointer to the source where buildConfig came from.',
})

export type GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSource = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema = Schema.Struct({
  configSource: Schema.optionalKey(GrafeasV1SlsaProvenanceZeroTwoSlsaConfigSourceSchema),
  environment: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ),
  ),
}).annotate({ description: 'Identifies the event that kicked off the build.' })

export type GrafeasV1SlsaProvenanceZeroTwoSlsaInvocation = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  uri: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'The collection of artifacts that influenced the build including sources, dependencies, build tools, base images, and so on.',
})

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMaterial = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema = Schema.Struct({
  environment: Schema.optionalKey(Schema.Boolean),
  materials: Schema.optionalKey(Schema.Boolean),
  parameters: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'Indicates that the builder claims certain fields in this message to be complete.',
})

export type GrafeasV1SlsaProvenanceZeroTwoSlsaCompleteness = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema
>

export const GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema = Schema.Struct({
  buildFinishedOn: Schema.optionalKey(Schema.String),
  buildInvocationId: Schema.optionalKey(Schema.String),
  buildStartedOn: Schema.optionalKey(Schema.String),
  completeness: Schema.optionalKey(GrafeasV1SlsaProvenanceZeroTwoSlsaCompletenessSchema),
  reproducible: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Other properties of the build.' })

export type GrafeasV1SlsaProvenanceZeroTwoSlsaMetadata = Schema.Schema.Type<
  typeof GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema
>

export const SlsaProvenanceZeroTwoSchema = Schema.Struct({
  buildConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ),
  ),
  buildType: Schema.optionalKey(Schema.String),
  builder: Schema.optionalKey(GrafeasV1SlsaProvenanceZeroTwoSlsaBuilderSchema),
  invocation: Schema.optionalKey(GrafeasV1SlsaProvenanceZeroTwoSlsaInvocationSchema),
  materials: Schema.optionalKey(Schema.Array(GrafeasV1SlsaProvenanceZeroTwoSlsaMaterialSchema)),
  metadata: Schema.optionalKey(GrafeasV1SlsaProvenanceZeroTwoSlsaMetadataSchema),
}).annotate({ description: 'See full explanation of fields at slsa.dev/provenance/v0.2.' })

export type SlsaProvenanceZeroTwo = Schema.Schema.Type<typeof SlsaProvenanceZeroTwoSchema>

export const SubjectSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        '`"": ""` Algorithms can be e.g. sha256, sha512 See https://github.com/in-toto/attestation/blob/main/spec/field_types.md#DigestSet',
    }),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const InTotoStatementSchema = Schema.Struct({
  _type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Always `https://in-toto.io/Statement/v0.1`.' }),
  ),
  predicateType: Schema.optionalKey(
    Schema.String.annotate({
      description: '`https://slsa.dev/provenance/v0.1` for SlsaProvenance.',
    }),
  ),
  provenance: Schema.optionalKey(InTotoProvenanceSchema),
  slsaProvenance: Schema.optionalKey(SlsaProvenanceSchema),
  slsaProvenanceZeroTwo: Schema.optionalKey(SlsaProvenanceZeroTwoSchema),
  subject: Schema.optionalKey(Schema.Array(SubjectSchema)),
}).annotate({
  description:
    'Spec defined at https://github.com/in-toto/attestation/tree/main/spec#statement The serialized InTotoStatement will be stored as Envelope.payload. Envelope.payloadType is always "application/vnd.in-toto+json".',
})

export type InTotoStatement = Schema.Schema.Type<typeof InTotoStatementSchema>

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
    Schema.String.annotate({
      description: 'Required. The type of hash that was performed, e.g. "SHA-256".',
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

export const BuildOccurrenceSchema = Schema.Struct({
  intotoProvenance: Schema.optionalKey(
    InTotoProvenanceSchema.annotate({
      description:
        'Deprecated. See InTotoStatement for the replacement. In-toto Provenance representation as defined in spec.',
    }),
  ),
  intotoStatement: Schema.optionalKey(
    InTotoStatementSchema.annotate({
      description:
        "In-toto Statement representation as defined in spec. The intoto_statement can contain any type of provenance. The serialized payload of the statement can be stored and signed in the Occurrence's envelope.",
    }),
  ),
  provenance: Schema.optionalKey(
    BuildProvenanceSchema.annotate({ description: 'The actual provenance for the build.' }),
  ),
  provenanceBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Serialized JSON representation of the provenance, used in generating the build signature in the corresponding build note. After verifying the signature, `provenance_bytes` can be unmarshalled and compared to the provenance to confirm that it is unchanged. A base64-encoded string representation of the provenance bytes is used for the signature in order to interoperate with openssl which expects this format for signature verification. The serialized form is captured both to avoid ambiguity in how the provenance is marshalled to json as well to prevent incompatibilities with future changes.',
    }),
  ),
}).annotate({ description: 'Details of a build occurrence.' })

export type BuildOccurrence = Schema.Schema.Type<typeof BuildOccurrenceSchema>

export const CVSSSchema = Schema.Struct({
  attackComplexity: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_COMPLEXITY_UNSPECIFIED',
      'ATTACK_COMPLEXITY_LOW',
      'ATTACK_COMPLEXITY_HIGH',
      'ATTACK_COMPLEXITY_MEDIUM',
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
  authentication: Schema.optionalKey(
    Schema.Literals([
      'AUTHENTICATION_UNSPECIFIED',
      'AUTHENTICATION_MULTIPLE',
      'AUTHENTICATION_SINGLE',
      'AUTHENTICATION_NONE',
    ]),
  ),
  availabilityImpact: Schema.optionalKey(
    Schema.Literals([
      'IMPACT_UNSPECIFIED',
      'IMPACT_HIGH',
      'IMPACT_LOW',
      'IMPACT_NONE',
      'IMPACT_PARTIAL',
      'IMPACT_COMPLETE',
    ]),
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
    ]),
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
    ]),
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
    'Common Vulnerability Scoring System. For details, see https://www.first.org/cvss/specification-document This is a message we will try to use for storing various versions of CVSS rather than making a separate proto for storing a specific version.',
})

export type CVSS = Schema.Schema.Type<typeof CVSSSchema>

export const CategorySchema = Schema.Struct({
  categoryId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the category.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized name of the category.' }),
  ),
}).annotate({ description: 'The category to which the update belongs.' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const NonCompliantFileSchema = Schema.Struct({
  displayCommand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Command to display the non-compliant files.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Empty if `display_command` is set.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Explains why a file is non compliant for a CIS check.',
    }),
  ),
}).annotate({
  description:
    "Details about files that caused a compliance check to fail. display_command is a single command that can be used to display a list of non compliant files. When there is no such command, we can also iterate a list of non compliant file using 'path'.",
})

export type NonCompliantFile = Schema.Schema.Type<typeof NonCompliantFileSchema>

export const ComplianceOccurrenceSchema = Schema.Struct({
  nonComplianceReason: Schema.optionalKey(Schema.String),
  nonCompliantFiles: Schema.optionalKey(Schema.Array(NonCompliantFileSchema)),
}).annotate({
  description:
    'An indication that the compliance checks in the associated ComplianceNote were not satisfied for particular resources or a specified reason.',
})

export type ComplianceOccurrence = Schema.Schema.Type<typeof ComplianceOccurrenceSchema>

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

export const DSSEAttestationOccurrenceSchema = Schema.Struct({
  envelope: Schema.optionalKey(
    EnvelopeSchema.annotate({
      description:
        'If doing something security critical, make sure to verify the signatures in this metadata.',
    }),
  ),
  statement: Schema.optionalKey(InTotoStatementSchema),
}).annotate({
  description:
    'Deprecated. Prefer to use a regular Occurrence, and populate the Envelope at the top level of the Occurrence.',
})

export type DSSEAttestationOccurrence = Schema.Schema.Type<typeof DSSEAttestationOccurrenceSchema>

export const DeploymentOccurrenceSchema = Schema.Struct({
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

export type DeploymentOccurrence = Schema.Schema.Type<typeof DeploymentOccurrenceSchema>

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

export const DiscoveryOccurrenceSchema = Schema.Struct({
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
  archiveTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time occurrences related to this discovery occurrence were archived.',
      readOnly: true,
    }),
  ),
  continuousAnalysis: Schema.optionalKey(
    Schema.Literals(['CONTINUOUS_ANALYSIS_UNSPECIFIED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'Whether the resource is continuously analyzed.',
    }),
  ),
  cpe: Schema.optionalKey(
    Schema.String.annotate({ description: 'The CPE of the resource being scanned.' }),
  ),
  lastScanTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time this resource was scanned.' }),
  ),
}).annotate({
  description: 'Provides information about the analysis status of a discovered resource.',
})

export type DiscoveryOccurrence = Schema.Schema.Type<typeof DiscoveryOccurrenceSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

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

export const GrafeasV1FileLocationSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For jars that are contained inside .war files, this filepath can indicate the path to war file combined with the path to jar file.',
    }),
  ),
}).annotate({ description: 'Indicates the location at which a package was found.' })

export type GrafeasV1FileLocation = Schema.Schema.Type<typeof GrafeasV1FileLocationSchema>

export const IdentitySchema = Schema.Struct({
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The revision number of the update.',
    }),
  ),
  updateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The revision independent identifier of the update.' }),
  ),
}).annotate({ description: 'The unique identifier of the update.' })

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const LayerSchema = Schema.Struct({
  arguments: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recovered arguments to the Dockerfile directive.' }),
  ),
  directive: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The recovered Dockerfile directive used to construct this layer. See https://docs.docker.com/engine/reference/builder/ for more information.',
    }),
  ),
}).annotate({ description: 'Layer holds metadata specific to a layer of a Docker image.' })

export type Layer = Schema.Schema.Type<typeof LayerSchema>

export const ImageOccurrenceSchema = Schema.Struct({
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
    'Details of the derived image portion of the DockerImage relationship. This image would be produced from a Dockerfile with FROM .',
})

export type ImageOccurrence = Schema.Schema.Type<typeof ImageOccurrenceSchema>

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

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const VersionSchema = Schema.Struct({
  epoch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Used to correct mistakes in the version numbering scheme.',
    }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable version string. This string is of the form :- and is only set when kind is NORMAL.',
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

export const LocationSchema = Schema.Struct({
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated. The CPE URI in [CPE format](https://cpe.mitre.org/specification/)',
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

export const PackageOccurrenceSchema = Schema.Struct({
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
  description: 'Details on how a particular software package was installed on a system.',
})

export type PackageOccurrence = Schema.Schema.Type<typeof PackageOccurrenceSchema>

export const UpgradeDistributionSchema = Schema.Struct({
  classification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The operating system classification of this Upgrade, as specified by the upstream operating system upgrade feed. For Windows the classification is one of the category_ids listed at https://docs.microsoft.com/en-us/previous-versions/windows/desktop/ff357803(v=vs.85)',
    }),
  ),
  cpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required - The specific operating system this metadata applies to. See https://cpe.mitre.org/specification/.',
    }),
  ),
  cve: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The cve tied to this Upgrade.' }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The severity as specified by the upstream operating system.',
    }),
  ),
}).annotate({
  description:
    'The Upgrade Distribution represents metadata about the Upgrade for each operating system (CPE). Some distributions have additional metadata around updates, classifying them into various categories and severities.',
})

export type UpgradeDistribution = Schema.Schema.Type<typeof UpgradeDistributionSchema>

export const WindowsUpdateSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description: 'The list of categories to which the update belongs.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized description of the update.' }),
  ),
  identity: Schema.optionalKey(
    IdentitySchema.annotate({ description: 'Required - The unique identifier for the update.' }),
  ),
  kbArticleIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The Microsoft Knowledge Base article IDs that are associated with the update.',
    }),
  ),
  lastPublishedTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last published timestamp of the update.' }),
  ),
  supportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hyperlink to the support information for the update.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized title of the update.' }),
  ),
}).annotate({
  description:
    'Windows Update represents the metadata about the update for the Windows operating system. The fields in this message come from the Windows Update API documented at https://docs.microsoft.com/en-us/windows/win32/api/wuapi/nn-wuapi-iupdate.',
})

export type WindowsUpdate = Schema.Schema.Type<typeof WindowsUpdateSchema>

export const UpgradeOccurrenceSchema = Schema.Struct({
  distribution: Schema.optionalKey(
    UpgradeDistributionSchema.annotate({
      description:
        'Metadata about the upgrade for available for the specific operating system for the resource_url. This allows efficient filtering, as well as making it easier to use the occurrence.',
    }),
  ),
  package: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for non-Windows OS. The package this Upgrade is for.',
    }),
  ),
  parsedVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description:
        'Required for non-Windows OS. The version of the package in a machine + human readable form.',
    }),
  ),
  windowsUpdate: Schema.optionalKey(
    WindowsUpdateSchema.annotate({
      description: 'Required for Windows OS. Represents the metadata about the Windows update.',
    }),
  ),
}).annotate({
  description:
    'An Upgrade Occurrence represents that a specific resource_url could install a specific upgrade. This presence is supplied via local sources (i.e. it is present in the mirror and the running system has noticed its availability). For Windows, both distribution and windows_update contain information for the Windows update.',
})

export type UpgradeOccurrence = Schema.Schema.Type<typeof UpgradeOccurrenceSchema>

export const PackageIssueSchema = Schema.Struct({
  affectedCpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was found in.',
    }),
  ),
  affectedPackage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The package this vulnerability was found in.',
    }),
  ),
  affectedVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description:
        'Required. The version of the package that is installed on the resource affected by this vulnerability.',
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
  fileLocation: Schema.optionalKey(
    Schema.Array(GrafeasV1FileLocationSchema).annotate({
      description: 'The location at which this package was found.',
    }),
  ),
  fixAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether a fix is available for this package.',
    }),
  ),
  fixedCpeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [CPE URI](https://cpe.mitre.org/specification/) this vulnerability was fixed in. It is possible for this to be different from the affected_cpe_uri.',
    }),
  ),
  fixedPackage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The package this vulnerability was fixed in. It is possible for this to be different from the affected_package.',
    }),
  ),
  fixedVersion: Schema.optionalKey(
    VersionSchema.annotate({
      description:
        'Required. The version of the package this vulnerability was fixed in. Setting this to VersionKind.MAXIMUM means no fix is yet available.',
    }),
  ),
  packageType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of package (e.g. OS, MAVEN, GO).' }),
  ),
}).annotate({
  description:
    'A detail for a distro and package this vulnerability occurrence was found in and its associated fix (if one is available).',
})

export type PackageIssue = Schema.Schema.Type<typeof PackageIssueSchema>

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

export const VulnerabilityOccurrenceSchema = Schema.Struct({
  cvssScore: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The CVSS score of this vulnerability. CVSS score is on a scale of 0 - 10 where 0 indicates low severity and 10 indicates high severity.',
    }),
  ),
  cvssV2: Schema.optionalKey(
    CVSSSchema.annotate({ description: 'The cvss v2 score for the vulnerability.' }),
  ),
  cvssVersion: Schema.optionalKey(
    Schema.Literals(['CVSS_VERSION_UNSPECIFIED', 'CVSS_VERSION_2', 'CVSS_VERSION_3']).annotate({
      description: 'Output only. CVSS version used to populate cvss_score and severity.',
    }),
  ),
  cvssv3: Schema.optionalKey(
    CVSSSchema.annotate({ description: 'The cvss v3 score for the vulnerability.' }),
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
        'The distro assigned severity for this vulnerability when it is available, otherwise this is the note provider assigned severity. When there are multiple PackageIssues for this vulnerability, they can have different effective severities because some might be provided by the distro while others are provided by the language ecosystem for a language pack. For this reason, it is advised to use the effective severity on the PackageIssue level. In the case where multiple PackageIssues have differing effective severities, this field should be the highest severity for any of the PackageIssues.',
    }),
  ),
  fixAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether at least one of the affected packages has a fix available.',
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
      description: 'Output only. The note provider assigned severity of this vulnerability.',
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
        'The type of package; whether native or non native (e.g., ruby gems, node.js packages, etc.).',
    }),
  ),
  vexAssessment: Schema.optionalKey(VexAssessmentSchema),
}).annotate({ description: 'An occurrence of a severity vulnerability on a resource.' })

export type VulnerabilityOccurrence = Schema.Schema.Type<typeof VulnerabilityOccurrenceSchema>

export const OccurrenceSchema = Schema.Struct({
  attestation: Schema.optionalKey(
    AttestationOccurrenceSchema.annotate({
      description: 'Describes an attestation of an artifact.',
    }),
  ),
  build: Schema.optionalKey(
    BuildOccurrenceSchema.annotate({ description: 'Describes a verifiable build.' }),
  ),
  compliance: Schema.optionalKey(
    ComplianceOccurrenceSchema.annotate({
      description: 'Describes a compliance violation on a linked resource.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The time this occurrence was created.' }),
  ),
  deployment: Schema.optionalKey(
    DeploymentOccurrenceSchema.annotate({
      description: 'Describes the deployment of an artifact on a runtime.',
    }),
  ),
  discovery: Schema.optionalKey(
    DiscoveryOccurrenceSchema.annotate({
      description: 'Describes when a resource was discovered.',
    }),
  ),
  dsseAttestation: Schema.optionalKey(
    DSSEAttestationOccurrenceSchema.annotate({
      description: 'Describes an attestation of an artifact using dsse.',
    }),
  ),
  envelope: Schema.optionalKey(
    EnvelopeSchema.annotate({ description: 'https://github.com/secure-systems-lab/dsse' }),
  ),
  image: Schema.optionalKey(
    ImageOccurrenceSchema.annotate({
      description: 'Describes how this resource derives from the basis in the associated note.',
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
      'UPGRADE',
      'COMPLIANCE',
      'DSSE_ATTESTATION',
      'VULNERABILITY_ASSESSMENT',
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
  package: Schema.optionalKey(
    PackageOccurrenceSchema.annotate({
      description: 'Describes the installation of a package on the linked resource.',
    }),
  ),
  remediation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of actions that can be taken to remedy the note.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. A URI that represents the resource for which the occurrence applies. For example, `https://gcr.io/project/image@sha256:123abc` for a Docker image.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time this occurrence was last updated.',
    }),
  ),
  upgrade: Schema.optionalKey(
    UpgradeOccurrenceSchema.annotate({
      description: 'Describes an available package upgrade on the linked resource.',
    }),
  ),
  vulnerability: Schema.optionalKey(
    VulnerabilityOccurrenceSchema.annotate({ description: 'Describes a security vulnerability.' }),
  ),
}).annotate({ description: 'An instance of an analysis type that has been found on a resource.' })

export type Occurrence = Schema.Schema.Type<typeof OccurrenceSchema>

export const ListVulnerabilitiesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A page token that can be used in a subsequent call to ListVulnerabilities to continue retrieving results.',
    }),
  ),
  occurrences: Schema.optionalKey(
    Schema.Array(OccurrenceSchema).annotate({
      description: 'The list of Vulnerability Occurrences resulting from a scan.',
    }),
  ),
}).annotate({
  description:
    'ListVulnerabilitiesResponse contains a single page of vulnerabilities resulting from a scan.',
})

export type ListVulnerabilitiesResponse = Schema.Schema.Type<
  typeof ListVulnerabilitiesResponseSchema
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
  response: Schema.toStandardSchemaV1(OperationSchema),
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

export const getV1beta1NameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1beta1NameCancelHandler = defineHandler({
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

export const postV1beta1NameWaitHandler = defineHandler({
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
      timeout: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1ParentScansAnalyzePackagesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(AnalyzePackagesRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentVulnerabilitiesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListVulnerabilitiesResponseSchema),
})
