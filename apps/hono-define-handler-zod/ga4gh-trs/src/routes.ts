import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChecksumSchema = z.object({
  checksum: z.string().meta({ description: 'The hex-string encoded checksum for the data. ' }),
  type: z
    .string()
    .meta({
      description:
        'The digest method used to create the checksum.\nThe value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].\nOther values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].\nGA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.',
    }),
})

export type Checksum = z.infer<typeof ChecksumSchema>

export const ToolFileSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        "Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.",
    })
    .exactOptional(),
  file_type: z
    .enum(['TEST_FILE', 'PRIMARY_DESCRIPTOR', 'SECONDARY_DESCRIPTOR', 'CONTAINERFILE', 'OTHER'])
    .exactOptional(),
  checksum: ChecksumSchema.exactOptional(),
})

export type ToolFile = z.infer<typeof ToolFileSchema>

export const ToolClassSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier for the class.' }).exactOptional(),
    name: z.string().meta({ description: 'A short friendly name for the class.' }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A longer explanation of what this class is and what it can accomplish.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.',
  })

export type ToolClass = z.infer<typeof ToolClassSchema>

export const ImageTypeSchema = z
  .enum(['Docker', 'Singularity', 'Conda'])
  .meta({ description: 'Indicates what kind of container is this image is.' })

export type ImageType = z.infer<typeof ImageTypeSchema>

export const ImageDataSchema = z
  .object({
    registry_host: z
      .string()
      .meta({
        description:
          'A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.',
        examples: [['registry.hub.docker.com']],
      })
      .exactOptional(),
    image_name: z
      .string()
      .meta({
        description: 'Used in conjunction with a registry_url if provided to locate images.',
        examples: [['quay.io/seqware/seqware_full/1.1', 'ubuntu:latest']],
      })
      .exactOptional(),
    size: z.int().meta({ description: 'Size of the container in bytes.' }).exactOptional(),
    updated: z
      .string()
      .meta({ description: 'Last time the container was updated.' })
      .exactOptional(),
    checksum: z
      .array(ChecksumSchema)
      .meta({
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
      })
      .exactOptional(),
    image_type: ImageTypeSchema.exactOptional(),
  })
  .meta({ description: 'Describes one container image.' })

export type ImageData = z.infer<typeof ImageDataSchema>

export const DescriptorTypeSchema = z
  .enum(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'])
  .meta({
    description:
      'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
  })

export type DescriptorType = z.infer<typeof DescriptorTypeSchema>

export const DescriptorTypeVersionSchema = z
  .string()
  .meta({
    description:
      'The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`',
  })

export type DescriptorTypeVersion = z.infer<typeof DescriptorTypeVersionSchema>

export const ToolVersionSchema = z
  .object({
    author: z
      .array(z.string())
      .meta({
        description:
          'Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the version.' }).exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL for this tool version in this registry.',
        examples: ['http://agora.broadinstitute.org/tools/123456/versions/1'],
      }),
    id: z
      .string()
      .meta({
        description: 'An identifier of the version of this tool for this particular tool registry.',
        examples: ['v1'],
      }),
    is_production: z
      .boolean()
      .meta({
        description:
          'This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum',
      })
      .exactOptional(),
    images: z
      .array(ImageDataSchema)
      .meta({
        description:
          'All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.',
      })
      .exactOptional(),
    descriptor_type: z
      .array(DescriptorTypeSchema)
      .meta({ description: 'The type (or types) of descriptors available.' })
      .exactOptional(),
    descriptor_type_version: z
      .record(z.string(), z.array(DescriptorTypeVersionSchema))
      .meta({
        description:
          'A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.',
        examples: ['{\n  "WDL": ["1.0", "1.1"],\n  "CWL": ["v1.0.2"],\n  "NFL": ["DSL2"]\n}\n'],
      })
      .exactOptional(),
    containerfile: z
      .boolean()
      .meta({
        description:
          'Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.',
      })
      .exactOptional(),
    meta_version: z
      .string()
      .meta({
        description:
          'The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.',
      })
      .exactOptional(),
    verified: z
      .boolean()
      .meta({
        description:
          'Reports whether this tool has been verified by a specific organization or individual.',
      })
      .exactOptional(),
    verified_source: z
      .array(z.string())
      .meta({
        description:
          'Source of metadata that can support a verified tool, such as an email or URL.',
      })
      .exactOptional(),
    signed: z
      .boolean()
      .meta({ description: 'Reports whether this version of the tool has been signed.' })
      .exactOptional(),
    included_apps: z
      .array(z.string())
      .meta({
        description: 'An array of IDs for the applications that are stored inside this tool.',
        examples: [['https://bio.tools/tool/mytum.de/SNAP2/1', 'https://bio.tools/bioexcel_seqqc']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.',
  })

export type ToolVersion = z.infer<typeof ToolVersionSchema>

export const ToolSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The URL for this tool in this registry.',
        examples: ['http://agora.broadinstitute.org/tools/123456'],
      }),
    id: z
      .string()
      .meta({
        description: 'A unique identifier of the tool, scoped to this registry.',
        examples: [123456],
      }),
    aliases: z
      .array(
        z
          .string()
          .meta({
            examples: [
              [
                '630d31c3-381e-488d-b639-ce5d047a0142',
                'dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142',
                'bio.tools:630d31c3-381e-488d-b639-ce5d047a0142',
              ],
            ],
          }),
      )
      .meta({
        description:
          'Support for this parameter is optional for tool registries that support aliases.\nA list of strings that can be used to identify this tool which could be  straight up URLs. \nThis can be used to expose alternative ids (such as GUIDs) for a tool\nfor registries. Can be used to match tools across registries.',
      })
      .exactOptional(),
    organization: z.string().meta({ description: 'The organization that published the image.' }),
    name: z.string().meta({ description: 'The name of the tool.' }).exactOptional(),
    toolclass: ToolClassSchema,
    description: z.string().meta({ description: 'The description of the tool.' }).exactOptional(),
    meta_version: z
      .string()
      .meta({
        description:
          'The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.',
      })
      .exactOptional(),
    has_checker: z
      .boolean()
      .meta({ description: 'Whether this tool has a checker tool associated with it.' })
      .exactOptional(),
    checker_url: z
      .string()
      .meta({
        description:
          'Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.',
      })
      .exactOptional(),
    versions: z
      .array(ToolVersionSchema)
      .meta({
        description:
          'A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.',
      }),
  })
  .meta({
    description:
      'A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.',
  })

export type Tool = z.infer<typeof ToolSchema>

export const DescriptorTypeWithPlainSchema = z
  .enum([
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
  .meta({
    description:
      'The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json',
  })

export type DescriptorTypeWithPlain = z.infer<typeof DescriptorTypeWithPlainSchema>

export const FileWrapperSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the file itself. One of url or content is required.' })
      .exactOptional(),
    checksum: z
      .array(ChecksumSchema)
      .meta({
        description:
          'A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. ',
        examples: [[{ checksum: 'ea2a5db69bd20a42976838790bc29294df3af02b', type: 'sha1' }]],
      })
      .exactOptional(),
    image_type: z
      .xor([ImageTypeSchema, DescriptorTypeSchema])
      .meta({ description: 'Optionally return additional information on the type of file this is' })
      .exactOptional(),
    url: z
      .string()
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A file provides content for one of\n- A tool descriptor is a metadata document that describes one or more tools.\n- A tool document that describes how to test with one or more sample test\nJSON.\n- A containerfile is a document that describes how to build a particular\ncontainer image. Examples include Dockerfiles for creating Docker images\nand Singularity recipes for Singularity images\n',
  })

export type FileWrapper = z.infer<typeof FileWrapperSchema>

export const ErrorSchema = z.object({
  code: z.int32().default(500),
  message: z.string().default('Internal Server Error').exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const VersionIdParamsSchema = z.string()
export const TypeParamsSchema = DescriptorTypeWithPlainSchema
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .default(1000)
export const OffsetParamsSchema = z.string()
export const IncludeVersionsParamsSchema = z.stringbool().default(true)

export const BEARERSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getServiceInfoHandler = defineHandler({
  response: z
    .object({
      id: z
        .string()
        .meta({
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
          examples: ['org.ga4gh.myservice'],
        }),
      name: z
        .string()
        .meta({
          description: 'Name of this service. Should be human readable.',
          examples: ['My project'],
        }),
      type: z
        .object({
          group: z
            .string()
            .meta({
              description:
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
              examples: ['org.ga4gh'],
            }),
          artifact: z
            .string()
            .meta({
              description:
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
              examples: ['beacon'],
            }),
          version: z
            .string()
            .meta({
              description:
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
              examples: ['1.0.0'],
            }),
        })
        .meta({ description: 'Type of a GA4GH service' }),
      description: z
        .string()
        .meta({
          description:
            'Description of the service. Should be human readable and provide information about the service.',
          examples: ['This service provides...'],
        })
        .exactOptional(),
      organization: z
        .object({
          name: z
            .string()
            .meta({
              description: 'Name of the organization responsible for the service',
              examples: ['My organization'],
            }),
          url: z
            .url()
            .meta({
              description: 'URL of the website of the organization (RFC 3986 format)',
              examples: ['https://example.com'],
            }),
        })
        .meta({ description: 'Organization providing the service' }),
      contactUrl: z
        .url()
        .meta({
          description:
            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
          examples: ['mailto:support@example.com'],
        })
        .exactOptional(),
      documentationUrl: z
        .url()
        .meta({
          description:
            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
          examples: ['https://docs.myservice.example.com'],
        })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
          examples: ['2019-06-04T12:58:19Z'],
        })
        .exactOptional(),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
          examples: ['2019-06-04T12:58:19Z'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description:
            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
          examples: ['test'],
        })
        .exactOptional(),
      version: z
        .string()
        .meta({
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
          examples: ['1.0.0'],
        }),
    })
    .meta({ description: 'GA4GH service' }),
})

export const getToolsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ includeVersions: z.stringbool().default(true).exactOptional() }),
  response: ToolSchema,
})

export const getToolsIdVersionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    offset: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: z.array(ToolVersionSchema),
})

export const getToolsIdVersionsVersionIdHandler = defineHandler({
  param: z.object({ id: z.string(), version_id: z.string() }),
  response: ToolVersionSchema,
})

export const getToolsHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    toolClass: z.string().exactOptional(),
    descriptorType: DescriptorTypeSchema.exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1),
      )
      .exactOptional(),
    registry: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    name: z.string().exactOptional(),
    toolname: z.string().exactOptional(),
    description: z.string().exactOptional(),
    author: z.string().exactOptional(),
    checker: z.stringbool().exactOptional(),
    includeVersions: z.stringbool().default(true).exactOptional(),
    offset: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: z.array(ToolSchema),
})

export const getToolsIdVersionsVersionIdTypeDescriptorHandler = defineHandler({
  param: z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
  response: FileWrapperSchema,
})

export const getToolsIdVersionsVersionIdTypeDescriptorRelativePathHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: DescriptorTypeWithPlainSchema,
    version_id: z.string(),
    relative_path: z.string().regex(/.+/),
  }),
  response: FileWrapperSchema,
})

export const getToolsIdVersionsVersionIdTypeTestsHandler = defineHandler({
  param: z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
  response: z.array(FileWrapperSchema),
})

export const getToolsIdVersionsVersionIdTypeFilesHandler = defineHandler({
  param: z.object({ id: z.string(), type: DescriptorTypeSchema, version_id: z.string() }),
  query: z.object({ format: z.literal('zip').exactOptional() }),
  response: z.array(ToolFileSchema),
})

export const getToolsIdVersionsVersionIdContainerfileHandler = defineHandler({
  param: z.object({ id: z.string(), version_id: z.string() }),
  response: z.array(FileWrapperSchema),
})

export const getToolClassesHandler = defineHandler({ response: z.array(ToolClassSchema) })
