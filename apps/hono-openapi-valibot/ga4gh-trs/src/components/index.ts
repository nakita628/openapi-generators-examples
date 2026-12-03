import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ChecksumSchema = v.pipe(
  v.object({
    checksum: v.pipe(v.string(), v.description('The hex-string encoded checksum for the data. ')),
    type: v.pipe(
      v.string(),
      v.description(
        'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
      ),
    ),
  }),
  v.metadata({ ref: 'Checksum' }),
)

export type Checksum = v.InferOutput<typeof ChecksumSchema>

export const ToolFileSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
        ),
      ),
      file_type: v.picklist([
        'TEST_FILE',
        'PRIMARY_DESCRIPTOR',
        'SECONDARY_DESCRIPTOR',
        'CONTAINERFILE',
        'OTHER',
      ]),
      checksum: ChecksumSchema,
    }),
  ),
  v.metadata({ ref: 'ToolFile' }),
)

export type ToolFile = v.InferOutput<typeof ToolFileSchema>

export const ToolClassSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the class.')),
        name: v.pipe(v.string(), v.description('A short friendly name for the class.')),
        description: v.pipe(
          v.string(),
          v.description('A longer explanation of what this class is and what it can accomplish.'),
        ),
      }),
    ),
    v.description(
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
    ),
  ),
  v.metadata({ ref: 'ToolClass' }),
)

export type ToolClass = v.InferOutput<typeof ToolClassSchema>

export const ImageTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['Docker', 'Singularity', 'Conda']),
    v.description('Indicates what kind of container is this image is.'),
  ),
  v.metadata({ ref: 'ImageType' }),
)

export type ImageType = v.InferOutput<typeof ImageTypeSchema>

export const ImageDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        registry_host: v.pipe(
          v.string(),
          v.description(
            'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
          ),
          v.metadata({ examples: [['registry.hub.docker.com']] }),
        ),
        image_name: v.pipe(
          v.string(),
          v.description('Used in conjunction with a registry_url if provided to locate images.'),
          v.metadata({ examples: [['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest']] }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Size of the container in bytes.'),
        ),
        updated: v.pipe(v.string(), v.description('Last time the container was updated.')),
        checksum: v.pipe(
          v.array(ChecksumSchema),
          v.description(
            'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
          ),
          v.metadata({
            examples: [
              [
                {
                  checksum: '77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182',
                  type: 'sha256',
                },
              ],
            ],
          }),
        ),
        image_type: ImageTypeSchema,
      }),
    ),
    v.description('Describes one container image.'),
  ),
  v.metadata({ ref: 'ImageData' }),
)

export type ImageData = v.InferOutput<typeof ImageDataSchema>

export const DescriptorTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK']),
    v.description(
      'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
    ),
  ),
  v.metadata({ ref: 'DescriptorType' }),
)

export type DescriptorType = v.InferOutput<typeof DescriptorTypeSchema>

export const DescriptorTypeVersionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
    ),
  ),
  v.metadata({ ref: 'DescriptorTypeVersion' }),
)

export type DescriptorTypeVersion = v.InferOutput<typeof DescriptorTypeVersionSchema>

export const ToolVersionSchema = v.pipe(
  v.pipe(
    v.object({
      author: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the version.'))),
      url: v.pipe(
        v.string(),
        v.description('The URL for this tool version in this registry.'),
        v.metadata({ examples: ['http://agora.broadinstitute.org/tools/123456/versions/1'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'An identifier of the version of this tool for this particular tool registry.',
        ),
        v.metadata({ examples: ['v1'] }),
      ),
      is_production: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
          ),
        ),
      ),
      images: v.optional(
        v.pipe(
          v.array(ImageDataSchema),
          v.description(
            'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
          ),
        ),
      ),
      descriptor_type: v.optional(
        v.pipe(
          v.array(DescriptorTypeSchema),
          v.description('The type (or types) of descriptors available.'),
        ),
      ),
      descriptor_type_version: v.optional(
        v.pipe(
          v.record(v.string(), v.array(DescriptorTypeVersionSchema)),
          v.description(
            'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
          ),
          v.metadata({
            examples: ['{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n'],
          }),
        ),
      ),
      containerfile: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
          ),
        ),
      ),
      meta_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
          ),
        ),
      ),
      verified: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Reports whether this tool has been verified by a specific organization or individual.',
          ),
        ),
      ),
      verified_source: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Source of metadata that can support a verified tool, such as an email or URL.',
          ),
        ),
      ),
      signed: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Reports whether this version of the tool has been signed.'),
        ),
      ),
      included_apps: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('An array of IDs for the applications that are stored inside this tool.'),
          v.metadata({
            examples: [
              ['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc'],
            ],
          }),
        ),
      ),
    }),
    v.description(
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
    ),
  ),
  v.metadata({ ref: 'ToolVersion' }),
)

export type ToolVersion = v.InferOutput<typeof ToolVersionSchema>

export const ToolSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('The URL for this tool in this registry.'),
        v.metadata({ examples: ['http://agora.broadinstitute.org/tools/123456'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A unique identifier of the tool, scoped to this registry.'),
        v.metadata({ examples: [123456] }),
      ),
      aliases: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  [
                    '630d31c3-381e-488d-b639-ce5d047a0142',
                    'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
                    'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
                  ],
                ],
              }),
            ),
          ),
          v.description(
            'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
          ),
        ),
      ),
      organization: v.pipe(v.string(), v.description('The organization that published the image.')),
      name: v.optional(v.pipe(v.string(), v.description('The name of the tool.'))),
      toolclass: ToolClassSchema,
      description: v.optional(v.pipe(v.string(), v.description('The description of the tool.'))),
      meta_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
          ),
        ),
      ),
      has_checker: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this tool has a checker tool associated with it.'),
        ),
      ),
      checker_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
          ),
        ),
      ),
      versions: v.pipe(
        v.array(ToolVersionSchema),
        v.description(
          'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
        ),
      ),
    }),
    v.description(
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
    ),
  ),
  v.metadata({ ref: 'Tool' }),
)

export type Tool = v.InferOutput<typeof ToolSchema>

export const DescriptorTypeWithPlainSchema = v.pipe(
  v.pipe(
    v.picklist([
      'CWL',
      'WDL',
      'NFL',
      'GALAXY',
      'SMK',
      'PLAIN_CWL',
      'PLAIN_WDL',
      'PLAIN_NFL',
      'PLAIN_GALAXY',
      'PLAIN_SMK',
    ]),
    v.description(
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
    ),
  ),
  v.metadata({ ref: 'DescriptorTypeWithPlain' }),
)

export type DescriptorTypeWithPlain = v.InferOutput<typeof DescriptorTypeWithPlainSchema>

export const FileWrapperSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The content of the file itself. One of url or content is required.'),
        ),
        checksum: v.pipe(
          v.array(ChecksumSchema),
          v.description(
            'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
          ),
          v.metadata({
            examples: [[{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }]],
          }),
        ),
        image_type: v.pipe(
          v.union([ImageTypeSchema, DescriptorTypeSchema]),
          v.description('Optionally return additional information on the type of file this is'),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
          ),
          v.metadata({
            examples: [
              {
                descriptorfile: {
                  url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl',
                },
                containerfile: {
                  url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile',
                },
              },
            ],
          }),
        ),
      }),
    ),
    v.description(
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
    ),
  ),
  v.metadata({ ref: 'FileWrapper' }),
)

export type FileWrapper = v.InferOutput<typeof FileWrapperSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      500,
    ),
    message: v.optional(v.string(), 'Internal Server Error'),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const VersionIdParamsSchema = resolver(v.string())
export const TypeParamsSchema = resolver(DescriptorTypeWithPlainSchema)
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      '1000',
    ),
    v.metadata({ default: 1000 }),
  ),
)
export const OffsetParamsSchema = resolver(v.string())
export const IncludeVersionsParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }
