import { t } from 'elysia'

export const ChecksumSchema = t.Object({
  checksum: t.String({ description: 'The hex-string encoded checksum for the data. ' }),
  type: t.String({
    description:
      'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
  }),
})

export const ToolFileSchema = t.Object({
  path: t.Optional(
    t.String({
      description:
        "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
    }),
  ),
  file_type: t.Optional(
    t.UnionEnum(
      ['TEST_FILE', 'PRIMARY_DESCRIPTOR', 'SECONDARY_DESCRIPTOR', 'CONTAINERFILE', 'OTHER'],
      { default: undefined },
    ),
  ),
  checksum: t.Optional(ChecksumSchema),
})

export const ToolClassSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier for the class.' })),
    name: t.Optional(t.String({ description: 'A short friendly name for the class.' })),
    description: t.Optional(
      t.String({
        description: 'A longer explanation of what this class is and what it can accomplish.',
      }),
    ),
  },
  {
    description:
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
  },
)

export const ImageTypeSchema = t.UnionEnum(['Docker', 'Singularity', 'Conda'], {
  description: 'Indicates what kind of container is this image is.',
  default: undefined,
})

export const ImageDataSchema = t.Object(
  {
    registry_host: t.Optional(
      t.String({
        example: ['registry.hub.docker.com'],
        description:
          'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
      }),
    ),
    image_name: t.Optional(
      t.String({
        example: ['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest'],
        description: 'Used in conjunction with a registry_url if provided to locate images.',
      }),
    ),
    size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Size of the container in bytes.' }),
    ),
    updated: t.Optional(t.String({ description: 'Last time the container was updated.' })),
    checksum: t.Optional(
      t.Array(ChecksumSchema, {
        example: [
          {
            checksum: '77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182',
            type: 'sha256',
          },
        ],
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
      }),
    ),
    image_type: t.Optional(ImageTypeSchema),
  },
  { description: 'Describes one container image.' },
)

export const DescriptorTypeSchema = t.UnionEnum(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'], {
  description:
    'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  default: undefined,
})

export const DescriptorTypeVersionSchema = t.String({
  description:
    'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
})

export const ToolVersionSchema = t.Object(
  {
    author: t.Optional(
      t.Array(t.String(), {
        description:
          'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the version.' })),
    url: t.String({
      example: 'http://agora.broadinstitute.org/tools/123456/versions/1',
      description: 'The URL for this tool version in this registry.',
    }),
    id: t.String({
      example: 'v1',
      description: 'An identifier of the version of this tool for this particular tool registry.',
    }),
    is_production: t.Optional(
      t.Boolean({
        description:
          'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
      }),
    ),
    images: t.Optional(
      t.Array(ImageDataSchema, {
        description:
          'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
      }),
    ),
    descriptor_type: t.Optional(
      t.Array(DescriptorTypeSchema, {
        description: 'The type (or types) of descriptors available.',
      }),
    ),
    descriptor_type_version: t.Optional(
      t.Record(t.String(), t.Array(DescriptorTypeVersionSchema), {
        example: '{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n',
        description:
          'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
      }),
    ),
    containerfile: t.Optional(
      t.Boolean({
        description:
          'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
      }),
    ),
    meta_version: t.Optional(
      t.String({
        description:
          'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    ),
    verified: t.Optional(
      t.Boolean({
        description:
          'Reports whether this tool has been verified by a specific organization or individual.',
      }),
    ),
    verified_source: t.Optional(
      t.Array(t.String(), {
        description:
          'Source of metadata that can support a verified tool, such as an email or URL.',
      }),
    ),
    signed: t.Optional(
      t.Boolean({ description: 'Reports whether this version of the tool has been signed.' }),
    ),
    included_apps: t.Optional(
      t.Array(t.String(), {
        example: ['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc'],
        description: 'An array of IDs for the applications that are stored inside this tool.',
      }),
    ),
  },
  {
    description:
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
  },
)

export const ToolSchema = t.Object(
  {
    url: t.String({
      example: 'http://agora.broadinstitute.org/tools/123456',
      description: 'The URL for this tool in this registry.',
    }),
    id: t.String({
      example: 123456,
      description: 'A unique identifier of the tool, scoped to this registry.',
    }),
    aliases: t.Optional(
      t.Array(
        t.String({
          example: [
            '630d31c3-381e-488d-b639-ce5d047a0142',
            'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
            'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
          ],
        }),
        {
          description:
            'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
        },
      ),
    ),
    organization: t.String({ description: 'The organization that published the image.' }),
    name: t.Optional(t.String({ description: 'The name of the tool.' })),
    toolclass: ToolClassSchema,
    description: t.Optional(t.String({ description: 'The description of the tool.' })),
    meta_version: t.Optional(
      t.String({
        description:
          'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    ),
    has_checker: t.Optional(
      t.Boolean({ description: 'Whether this tool has a checker tool associated with it.' }),
    ),
    checker_url: t.Optional(
      t.String({
        description:
          'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
      }),
    ),
    versions: t.Array(ToolVersionSchema, {
      description:
        'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
    }),
  },
  {
    description:
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
  },
)

export const DescriptorTypeWithPlainSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
    default: undefined,
  },
)

export const FileWrapperSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        description: 'The content of the file itself. One of url or content is required.',
      }),
    ),
    checksum: t.Optional(
      t.Array(ChecksumSchema, {
        example: [{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }],
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
      }),
    ),
    image_type: t.Optional(
      t.Union([ImageTypeSchema, DescriptorTypeSchema], {
        description: 'Optionally return additional information on the type of file this is',
      }),
    ),
    url: t.Optional(
      t.String({
        example: {
          descriptorfile: {
            url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl',
          },
          containerfile: {
            url: 'https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile',
          },
        },
        description:
          'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
      }),
    ),
  },
  {
    description:
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
  },
)

export const ErrorSchema = t.Object({
  code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 500 }),
  message: t.Optional(t.String({ default: 'Internal Server Error' })),
})
