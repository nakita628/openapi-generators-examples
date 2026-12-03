import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ChecksumSchema = Schema.Struct({
  checksum: Schema.String.annotate({
    description: 'The hex-string encoded checksum for the data. ',
  }),
  type: Schema.String.annotate({
    description:
      'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
  }),
}).annotate({ identifier: 'Checksum' })

export type Checksum = Schema.Schema.Type<typeof ChecksumSchema>

export const ToolFileSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
    }),
  ),
  file_type: Schema.optionalKey(
    Schema.Literals([
      'TEST_FILE',
      'PRIMARY_DESCRIPTOR',
      'SECONDARY_DESCRIPTOR',
      'CONTAINERFILE',
      'OTHER',
    ]),
  ),
  checksum: Schema.optionalKey(ChecksumSchema),
}).annotate({ identifier: 'ToolFile' })

export type ToolFile = Schema.Schema.Type<typeof ToolFileSchema>

export const ToolClassSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the class.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short friendly name for the class.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer explanation of what this class is and what it can accomplish.',
    }),
  ),
})
  .annotate({
    description:
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
  })
  .annotate({ identifier: 'ToolClass' })

export type ToolClass = Schema.Schema.Type<typeof ToolClassSchema>

export const ImageTypeSchema = Schema.Literals(['Docker', 'Singularity', 'Conda'])
  .annotate({ description: 'Indicates what kind of container is this image is.' })
  .annotate({ identifier: 'ImageType' })

export type ImageType = Schema.Schema.Type<typeof ImageTypeSchema>

export const ImageDataSchema = Schema.Struct({
  registry_host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
      jsonSchemaExamples: [['registry.hub.docker.com']],
    }),
  ),
  image_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used in conjunction with a registry_url if provided to locate images.',
      jsonSchemaExamples: [['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest']],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Size of the container in bytes.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last time the container was updated.' }),
  ),
  checksum: Schema.optionalKey(
    Schema.Array(ChecksumSchema).annotate({
      description:
        'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.',
      jsonSchemaExamples: [
        [
          {
            checksum: '77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182',
            type: 'sha256',
          },
        ],
      ],
    }),
  ),
  image_type: Schema.optionalKey(ImageTypeSchema),
})
  .annotate({ description: 'Describes one container image.' })
  .annotate({ identifier: 'ImageData' })

export type ImageData = Schema.Schema.Type<typeof ImageDataSchema>

export const DescriptorTypeSchema = Schema.Literals(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'])
  .annotate({
    description:
      'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  })
  .annotate({ identifier: 'DescriptorType' })

export type DescriptorType = Schema.Schema.Type<typeof DescriptorTypeSchema>

export const DescriptorTypeVersionSchema = Schema.String.annotate({
  description:
    'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
}).annotate({ identifier: 'DescriptorTypeVersion' })

export type DescriptorTypeVersion = Schema.Schema.Type<typeof DescriptorTypeVersionSchema>

export const ToolVersionSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the version.' })),
  url: Schema.String.annotate({
    description: 'The URL for this tool version in this registry.',
    jsonSchemaExamples: ['http://agora.broadinstitute.org/tools/123456/versions/1'],
  }),
  id: Schema.String.annotate({
    description: 'An identifier of the version of this tool for this particular tool registry.',
    jsonSchemaExamples: ['v1'],
  }),
  is_production: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageDataSchema).annotate({
      description:
        'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
    }),
  ),
  descriptor_type: Schema.optionalKey(
    Schema.Array(DescriptorTypeSchema).annotate({
      description: 'The type (or types) of descriptors available.',
    }),
  ),
  descriptor_type_version: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(DescriptorTypeVersionSchema)).annotate({
      description:
        'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
      jsonSchemaExamples: [
        '{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n',
      ],
    }),
  ),
  containerfile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
    }),
  ),
  meta_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
    }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Reports whether this tool has been verified by a specific organization or individual.',
    }),
  ),
  verified_source: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Source of metadata that can support a verified tool, such as an email or URL.',
    }),
  ),
  signed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Reports whether this version of the tool has been signed.',
    }),
  ),
  included_apps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of IDs for the applications that are stored inside this tool.',
      jsonSchemaExamples: [
        ['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc'],
      ],
    }),
  ),
})
  .annotate({
    description:
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
  })
  .annotate({ identifier: 'ToolVersion' })

export type ToolVersion = Schema.Schema.Type<typeof ToolVersionSchema>

export const ToolSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The URL for this tool in this registry.',
    jsonSchemaExamples: ['http://agora.broadinstitute.org/tools/123456'],
  }),
  id: Schema.String.annotate({
    description: 'A unique identifier of the tool, scoped to this registry.',
    jsonSchemaExamples: [123456],
  }),
  aliases: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        jsonSchemaExamples: [
          [
            '630d31c3-381e-488d-b639-ce5d047a0142',
            'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
            'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
          ],
        ],
      }),
    ).annotate({
      description:
        'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
    }),
  ),
  organization: Schema.String.annotate({
    description: 'The organization that published the image.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the tool.' })),
  toolclass: ToolClassSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the tool.' }),
  ),
  meta_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
    }),
  ),
  has_checker: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this tool has a checker tool associated with it.',
    }),
  ),
  checker_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
    }),
  ),
  versions: Schema.Array(ToolVersionSchema).annotate({
    description:
      'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
  }),
})
  .annotate({
    description:
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
  })
  .annotate({ identifier: 'Tool' })

export type Tool = Schema.Schema.Type<typeof ToolSchema>

export const DescriptorTypeWithPlainSchema = Schema.Literals([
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
])
  .annotate({
    description:
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
  })
  .annotate({ identifier: 'DescriptorTypeWithPlain' })

export type DescriptorTypeWithPlain = Schema.Schema.Type<typeof DescriptorTypeWithPlainSchema>

export const FileWrapperSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the file itself. One of url or content is required.',
    }),
  ),
  checksum: Schema.optionalKey(
    Schema.Array(ChecksumSchema).annotate({
      description:
        'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
      jsonSchemaExamples: [
        [{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }],
      ],
    }),
  ),
  image_type: Schema.optionalKey(
    Schema.Union([ImageTypeSchema, DescriptorTypeSchema]).annotate({
      description: 'Optionally return additional information on the type of file this is',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.',
      jsonSchemaExamples: [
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
})
  .annotate({
    description:
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
  })
  .annotate({ identifier: 'FileWrapper' })

export type FileWrapper = Schema.Schema.Type<typeof FileWrapperSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
  message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Internal Server Error'))),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const VersionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TypeParamsSchema = resolver(Schema.toStandardSchemaV1(DescriptorTypeWithPlainSchema))
export const IdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt32())
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
  ),
)
export const OffsetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IncludeVersionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }
