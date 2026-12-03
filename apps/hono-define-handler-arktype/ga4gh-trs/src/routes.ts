import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ChecksumSchema = type({
  checksum: type('string').describe('The hex-string encoded checksum for the data. '),
  type: type('string').describe(
    'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
  ),
})

export type Checksum = typeof ChecksumSchema.infer

export const ToolFileSchema = type({
  'path?': type('string').describe(
    "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
  ),
  'file_type?':
    "'TEST_FILE' | 'PRIMARY_DESCRIPTOR' | 'SECONDARY_DESCRIPTOR' | 'CONTAINERFILE' | 'OTHER'",
  'checksum?': ChecksumSchema,
})

export type ToolFile = typeof ToolFileSchema.infer

export const ToolClassSchema = type({
  'id?': type('string').describe('The unique identifier for the class.'),
  'name?': type('string').describe('A short friendly name for the class.'),
  'description?': type('string').describe(
    'A longer explanation of what this class is and what it can accomplish.',
  ),
}).describe(
  'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
)

export type ToolClass = typeof ToolClassSchema.infer

export const ImageTypeSchema = type("'Docker' | 'Singularity' | 'Conda'").describe(
  'Indicates what kind of container is this image is.',
)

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
}).describe('Describes one container image.')

export type ImageData = typeof ImageDataSchema.infer

export const DescriptorTypeSchema = type("'CWL' | 'WDL' | 'NFL' | 'GALAXY' | 'SMK'").describe(
  'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
)

export type DescriptorType = typeof DescriptorTypeSchema.infer

export const DescriptorTypeVersionSchema = type('string').describe(
  'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
)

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
}).describe(
  'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
)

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
}).describe(
  'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
)

export type Tool = typeof ToolSchema.infer

export const DescriptorTypeWithPlainSchema = type(
  "'CWL' | 'WDL' | 'NFL' | 'GALAXY' | 'SMK' | 'PLAIN_CWL' | 'PLAIN_WDL' | 'PLAIN_NFL' | 'PLAIN_GALAXY' | 'PLAIN_SMK'",
).describe(
  'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
)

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
}).describe(
  'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
)

export type FileWrapper = typeof FileWrapperSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const VersionIdParamsSchema = type('string')
export const TypeParamsSchema = DescriptorTypeWithPlainSchema
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const OffsetParamsSchema = type('string')
export const IncludeVersionsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getServiceInfoHandler = defineHandler({
  response: {
    '~standard': type({
      id: type('string').describe(
        'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
      ),
      name: type('string').describe('Name of this service. Should be human readable.'),
      type: type({
        group: type('string').describe(
          "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
        ),
        artifact: type('string').describe(
          'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
        ),
        version: type('string').describe(
          'Version of the API or specification. GA4GH specifications use semantic versioning.',
        ),
      }).describe('Type of a GA4GH service'),
      'description?': type('string').describe(
        'Description of the service. Should be human readable and provide information about the service.',
      ),
      organization: type({
        name: type('string').describe('Name of the organization responsible for the service'),
        url: type('string.url').describe(
          'URL of the website of the organization (RFC 3986 format)',
        ),
      }).describe('Organization providing the service'),
      'contactUrl?': type('string.url').describe(
        'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
      ),
      'documentationUrl?': type('string.url').describe(
        'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Timestamp describing when the service was last updated (RFC 3339 format)'),
      'environment?': type('string').describe(
        'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
      ),
      version: type('string').describe(
        'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
      ),
    }).describe('GA4GH service')['~standard'],
  },
})

export const getToolsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ToolSchema['~standard'] },
})

export const getToolsIdVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ToolVersionSchema).array()['~standard'] },
})

export const getToolsIdVersionsVersionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', version_id: 'string' })['~standard'] },
  response: { '~standard': ToolVersionSchema['~standard'] },
})

export const getToolsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'alias?': 'string',
      'toolClass?': 'string',
      'descriptorType?': DescriptorTypeSchema,
      'tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
      'registry?': 'string',
      'organization?': 'string',
      'name?': 'string',
      'toolname?': 'string',
      'description?': 'string',
      'author?': 'string',
      'checker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeVersions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ToolSchema).array()['~standard'] },
})

export const getToolsIdVersionsVersionIdTypeDescriptorHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': FileWrapperSchema['~standard'] },
})

export const getToolsIdVersionsVersionIdTypeDescriptorRelativePathHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: DescriptorTypeWithPlainSchema,
      version_id: 'string',
      relative_path: type('string').and(/.+/),
    })['~standard'],
  },
  response: { '~standard': FileWrapperSchema['~standard'] },
})

export const getToolsIdVersionsVersionIdTypeTestsHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', type: DescriptorTypeWithPlainSchema, version_id: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(FileWrapperSchema).array()['~standard'] },
})

export const getToolsIdVersionsVersionIdTypeFilesHandler = defineHandler({
  param: {
    '~standard': type({ id: 'string', type: DescriptorTypeSchema, version_id: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'format?': "'zip'" })['~standard'] },
  response: { '~standard': type(ToolFileSchema).array()['~standard'] },
})

export const getToolsIdVersionsVersionIdContainerfileHandler = defineHandler({
  param: { '~standard': type({ id: 'string', version_id: 'string' })['~standard'] },
  response: { '~standard': type(FileWrapperSchema).array()['~standard'] },
})

export const getToolClassesHandler = defineHandler({
  response: { '~standard': type(ToolClassSchema).array()['~standard'] },
})
