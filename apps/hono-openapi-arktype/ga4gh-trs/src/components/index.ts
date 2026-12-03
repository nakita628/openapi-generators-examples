import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ChecksumSchema = type({
  checksum: type('string').describe('The hex-string encoded checksum for the data. '),
  type: type('string').describe(
    'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
  ),
}).configure({ ref: 'Checksum' })

export type Checksum = typeof ChecksumSchema.infer

export const ToolFileSchema = type({
  'path?': type('string').describe(
    "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
  ),
  'file_type?':
    "'TEST_FILE' | 'PRIMARY_DESCRIPTOR' | 'SECONDARY_DESCRIPTOR' | 'CONTAINERFILE' | 'OTHER'",
  'checksum?': ChecksumSchema,
}).configure({ ref: 'ToolFile' })

export type ToolFile = typeof ToolFileSchema.infer

export const ToolClassSchema = type({
  'id?': type('string').describe('The unique identifier for the class.'),
  'name?': type('string').describe('A short friendly name for the class.'),
  'description?': type('string').describe(
    'A longer explanation of what this class is and what it can accomplish.',
  ),
})
  .describe(
    'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
  )
  .configure({ ref: 'ToolClass' })

export type ToolClass = typeof ToolClassSchema.infer

export const ImageTypeSchema = type("'Docker' | 'Singularity' | 'Conda'")
  .describe('Indicates what kind of container is this image is.')
  .configure({ ref: 'ImageType' })

export type ImageType = typeof ImageTypeSchema.infer

export const ImageDataSchema = type({
  'registry_host?': type('string').describe(
    'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
  ),
  'image_name?': type('string').describe(
    'Used in conjunction with a registry_url if provided to locate images.',
  ),
  'size?': type('number.integer').describe('Size of the container in bytes.'),
  'updated?': type('string').describe('Last time the container was updated.'),
  'checksum?': type(ChecksumSchema)
    .array()
    .describe(
      'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
    ),
  'image_type?': ImageTypeSchema,
})
  .describe('Describes one container image.')
  .configure({ ref: 'ImageData' })

export type ImageData = typeof ImageDataSchema.infer

export const DescriptorTypeSchema = type("'CWL' | 'WDL' | 'NFL' | 'GALAXY' | 'SMK'")
  .describe(
    'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  )
  .configure({ ref: 'DescriptorType' })

export type DescriptorType = typeof DescriptorTypeSchema.infer

export const DescriptorTypeVersionSchema = type('string')
  .describe(
    'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
  )
  .configure({ ref: 'DescriptorTypeVersion' })

export type DescriptorTypeVersion = typeof DescriptorTypeVersionSchema.infer

export const ToolVersionSchema = type({
  'author?': type('string[]').describe(
    'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
  ),
  'name?': type('string').describe('The name of the version.'),
  url: type('string').describe('The URL for this tool version in this registry.'),
  id: type('string').describe(
    'An identifier of the version of this tool for this particular tool registry.',
  ),
  'is_production?': type('boolean').describe(
    'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
  ),
  'images?': type(ImageDataSchema)
    .array()
    .describe(
      'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
    ),
  'descriptor_type?': type(DescriptorTypeSchema)
    .array()
    .describe('The type (or types) of descriptors available.'),
  'descriptor_type_version?': type({
    '[string]': type(DescriptorTypeVersionSchema).array(),
  }).describe(
    'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
  ),
  'containerfile?': type('boolean').describe(
    'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
  ),
  'description?': type('string').describe(
    'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
  ),
  'meta_version?': type('string').describe(
    'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
  ),
  'verified?': type('boolean').describe(
    'Reports whether this tool has been verified by a specific organization or individual.',
  ),
  'verified_source?': type('string[]').describe(
    'Source of metadata that can support a verified tool, such as an email or URL.',
  ),
  'signed?': type('boolean').describe('Reports whether this version of the tool has been signed.'),
  'included_apps?': type('string[]').describe(
    'An array of IDs for the applications that are stored inside this tool.',
  ),
})
  .describe(
    'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
  )
  .configure({ ref: 'ToolVersion' })

export type ToolVersion = typeof ToolVersionSchema.infer

export const ToolSchema = type({
  url: type('string').describe('The URL for this tool in this registry.'),
  id: type('string').describe('A unique identifier of the tool, scoped to this registry.'),
  'aliases?': type('string[]').describe(
    'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
  ),
  organization: type('string').describe('The organization that published the image.'),
  'name?': type('string').describe('The name of the tool.'),
  toolclass: ToolClassSchema,
  'description?': type('string').describe('The description of the tool.'),
  'meta_version?': type('string').describe(
    'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
  ),
  'has_checker?': type('boolean').describe(
    'Whether this tool has a checker tool associated with it.',
  ),
  'checker_url?': type('string').describe(
    'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
  ),
  versions: type(ToolVersionSchema)
    .array()
    .describe(
      'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
    ),
})
  .describe(
    'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
  )
  .configure({ ref: 'Tool' })

export type Tool = typeof ToolSchema.infer

export const DescriptorTypeWithPlainSchema = type(
  "'CWL' | 'WDL' | 'NFL' | 'GALAXY' | 'SMK' | 'PLAIN_CWL' | 'PLAIN_WDL' | 'PLAIN_NFL' | 'PLAIN_GALAXY' | 'PLAIN_SMK'",
)
  .describe(
    'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
  )
  .configure({ ref: 'DescriptorTypeWithPlain' })

export type DescriptorTypeWithPlain = typeof DescriptorTypeWithPlainSchema.infer

export const FileWrapperSchema = type({
  'content?': type('string').describe(
    'The content of the file itself. One of url or content is required.',
  ),
  'checksum?': type(ChecksumSchema)
    .array()
    .describe(
      'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
    ),
  'image_type?': type(ImageTypeSchema)
    .or(DescriptorTypeSchema)
    .describe('Optionally return additional information on the type of file this is'),
  'url?': type('string').describe(
    'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
  ),
})
  .describe(
    'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
  )
  .configure({ ref: 'FileWrapper' })

export type FileWrapper = typeof FileWrapperSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const VersionIdParamsSchema = resolver(type('string'))
export const TypeParamsSchema = resolver(DescriptorTypeWithPlainSchema)
export const IdParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const OffsetParamsSchema = resolver(type('string'))
export const IncludeVersionsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }
