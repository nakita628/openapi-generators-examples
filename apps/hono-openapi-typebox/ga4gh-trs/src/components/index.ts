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

export const ChecksumSchema = Type.Object(
  {
    checksum: Type.String({ description: 'The hex-string encoded checksum for the data. ' }),
    type: Type.String({
      description:
        'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
    }),
  },
  { ref: 'Checksum' },
)

export type Checksum = Static<typeof ChecksumSchema>

export const ToolFileSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
      }),
    ),
    file_type: Type.Optional(
      Type.Union([
        Type.Literal('TEST_FILE'),
        Type.Literal('PRIMARY_DESCRIPTOR'),
        Type.Literal('SECONDARY_DESCRIPTOR'),
        Type.Literal('CONTAINERFILE'),
        Type.Literal('OTHER'),
      ]),
    ),
    checksum: Type.Optional(ChecksumSchema),
  },
  { ref: 'ToolFile' },
)

export type ToolFile = Static<typeof ToolFileSchema>

export const ToolClassSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier for the class.' })),
    name: Type.Optional(Type.String({ description: 'A short friendly name for the class.' })),
    description: Type.Optional(
      Type.String({
        description: 'A longer explanation of what this class is and what it can accomplish.',
      }),
    ),
  },
  {
    ref: 'ToolClass',
    description:
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
  },
)

export type ToolClass = Static<typeof ToolClassSchema>

export const ImageTypeSchema = Type.Union(
  [Type.Literal('Docker'), Type.Literal('Singularity'), Type.Literal('Conda')],
  { ref: 'ImageType', description: 'Indicates what kind of container is this image is.' },
)

export type ImageType = Static<typeof ImageTypeSchema>

export const ImageDataSchema = Type.Object(
  {
    registry_host: Type.Optional(
      Type.String({
        description:
          'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
        examples: [['registry.hub.docker.com']],
      }),
    ),
    image_name: Type.Optional(
      Type.String({
        description: 'Used in conjunction with a registry_url if provided to locate images.',
        examples: [['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest']],
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size of the container in bytes.' })),
    updated: Type.Optional(Type.String({ description: 'Last time the container was updated.' })),
    checksum: Type.Optional(
      Type.Array(ChecksumSchema, {
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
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
    image_type: Type.Optional(ImageTypeSchema),
  },
  { ref: 'ImageData', description: 'Describes one container image.' },
)

export type ImageData = Static<typeof ImageDataSchema>

export const DescriptorTypeSchema = Type.Union(
  [
    Type.Literal('CWL'),
    Type.Literal('WDL'),
    Type.Literal('NFL'),
    Type.Literal('GALAXY'),
    Type.Literal('SMK'),
  ],
  {
    ref: 'DescriptorType',
    description:
      'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  },
)

export type DescriptorType = Static<typeof DescriptorTypeSchema>

export const DescriptorTypeVersionSchema = Type.String({
  ref: 'DescriptorTypeVersion',
  description:
    'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
})

export type DescriptorTypeVersion = Static<typeof DescriptorTypeVersionSchema>

export const ToolVersionSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the version.' })),
    url: Type.String({
      description: 'The URL for this tool version in this registry.',
      examples: ['http://agora.broadinstitute.org/tools/123456/versions/1'],
    }),
    id: Type.String({
      description: 'An identifier of the version of this tool for this particular tool registry.',
      examples: ['v1'],
    }),
    is_production: Type.Optional(
      Type.Boolean({
        description:
          'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageDataSchema, {
        description:
          'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
      }),
    ),
    descriptor_type: Type.Optional(
      Type.Array(DescriptorTypeSchema, {
        description: 'The type (or types) of descriptors available.',
      }),
    ),
    descriptor_type_version: Type.Optional(
      Type.Record(Type.String(), Type.Array(DescriptorTypeVersionSchema), {
        description:
          'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
        examples: ['{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n'],
      }),
    ),
    containerfile: Type.Optional(
      Type.Boolean({
        description:
          'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
      }),
    ),
    meta_version: Type.Optional(
      Type.String({
        description:
          'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    ),
    verified: Type.Optional(
      Type.Boolean({
        description:
          'Reports whether this tool has been verified by a specific organization or individual.',
      }),
    ),
    verified_source: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Source of metadata that can support a verified tool, such as an email or URL.',
      }),
    ),
    signed: Type.Optional(
      Type.Boolean({ description: 'Reports whether this version of the tool has been signed.' }),
    ),
    included_apps: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of IDs for the applications that are stored inside this tool.',
        examples: [['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc']],
      }),
    ),
  },
  {
    ref: 'ToolVersion',
    description:
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
  },
)

export type ToolVersion = Static<typeof ToolVersionSchema>

export const ToolSchema = Type.Object(
  {
    url: Type.String({
      description: 'The URL for this tool in this registry.',
      examples: ['http://agora.broadinstitute.org/tools/123456'],
    }),
    id: Type.String({
      description: 'A unique identifier of the tool, scoped to this registry.',
      examples: [123456],
    }),
    aliases: Type.Optional(
      Type.Array(
        Type.String({
          examples: [
            [
              '630d31c3-381e-488d-b639-ce5d047a0142',
              'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
              'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
            ],
          ],
        }),
        {
          description:
            'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
        },
      ),
    ),
    organization: Type.String({ description: 'The organization that published the image.' }),
    name: Type.Optional(Type.String({ description: 'The name of the tool.' })),
    toolclass: ToolClassSchema,
    description: Type.Optional(Type.String({ description: 'The description of the tool.' })),
    meta_version: Type.Optional(
      Type.String({
        description:
          'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
      }),
    ),
    has_checker: Type.Optional(
      Type.Boolean({ description: 'Whether this tool has a checker tool associated with it.' }),
    ),
    checker_url: Type.Optional(
      Type.String({
        description:
          'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
      }),
    ),
    versions: Type.Array(ToolVersionSchema, {
      description:
        'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
    }),
  },
  {
    ref: 'Tool',
    description:
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
  },
)

export type Tool = Static<typeof ToolSchema>

export const DescriptorTypeWithPlainSchema = Type.Union(
  [
    Type.Literal('CWL'),
    Type.Literal('WDL'),
    Type.Literal('NFL'),
    Type.Literal('GALAXY'),
    Type.Literal('SMK'),
    Type.Literal('PLAIN_CWL'),
    Type.Literal('PLAIN_WDL'),
    Type.Literal('PLAIN_NFL'),
    Type.Literal('PLAIN_GALAXY'),
    Type.Literal('PLAIN_SMK'),
  ],
  {
    ref: 'DescriptorTypeWithPlain',
    description:
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
  },
)

export type DescriptorTypeWithPlain = Static<typeof DescriptorTypeWithPlainSchema>

export const FileWrapperSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'The content of the file itself. One of url or content is required.',
      }),
    ),
    checksum: Type.Optional(
      Type.Array(ChecksumSchema, {
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
        examples: [[{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }]],
      }),
    ),
    image_type: Type.Optional(
      Type.Union([ImageTypeSchema, DescriptorTypeSchema], {
        description: 'Optionally return additional information on the type of file this is',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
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
  },
  {
    ref: 'FileWrapper',
    description:
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
  },
)

export type FileWrapper = Static<typeof FileWrapperSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ default: 500 })),
    message: Type.Optional(Type.String({ default: 'Internal Server Error' })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const VersionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TypeParamsSchema = resolver(toStandardSchemaV1(DescriptorTypeWithPlainSchema))
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IncludeVersionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }
