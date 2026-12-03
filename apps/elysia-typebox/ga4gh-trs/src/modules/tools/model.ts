import { t, type UnwrapSchema } from 'elysia'
import {
  FileWrapperSchema,
  ToolSchema,
  ToolFileSchema,
  ToolVersionSchema,
} from '../../components/schemas'

export const ToolsModel = {
  toolsIdGetParams: t.Object({ id: t.String() }),
  toolsIdGetQuery: t.Object({ includeVersions: t.Optional(t.Boolean({ default: true })) }),
  toolsIdVersionsGetParams: t.Object({ id: t.String() }),
  toolsIdVersionsGetQuery: t.Object({
    offset: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1000 }),
    ),
  }),
  toolsIdVersionsGetResponse200: t.Array(ToolVersionSchema),
  toolsIdVersionsVersionIdGetParams: t.Object({ id: t.String(), version_id: t.String() }),
  toolsGetQuery: t.Object({
    id: t.Optional(t.String()),
    alias: t.Optional(t.String()),
    toolClass: t.Optional(t.String()),
    descriptorType: t.Optional(
      t.UnionEnum(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'], {
        description:
          'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
        default: undefined,
      }),
    ),
    tags: t.Optional(t.Array(t.String(), { minItems: 1 })),
    registry: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    name: t.Optional(t.String()),
    toolname: t.Optional(t.String()),
    description: t.Optional(t.String()),
    author: t.Optional(t.String()),
    checker: t.Optional(t.Boolean()),
    includeVersions: t.Optional(t.Boolean({ default: true })),
    offset: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1000 }),
    ),
  }),
  toolsGetResponse200: t.Array(ToolSchema),
  toolsIdVersionsVersionIdTypeDescriptorGetParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(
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
    ),
    version_id: t.String(),
  }),
  toolsIdVersionsVersionIdTypeDescriptorRelativePathGetParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(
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
    ),
    version_id: t.String(),
    relative_path: t.String({ pattern: '.+' }),
  }),
  toolsIdVersionsVersionIdTypeTestsGetParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(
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
    ),
    version_id: t.String(),
  }),
  toolsIdVersionsVersionIdTypeTestsGetResponse200: t.Array(FileWrapperSchema),
  toolsIdVersionsVersionIdTypeFilesGetParams: t.Object({
    id: t.String(),
    type: t.UnionEnum(['CWL', 'WDL', 'NFL', 'GALAXY', 'SMK'], {
      description:
        'The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.',
      default: undefined,
    }),
    version_id: t.String(),
  }),
  toolsIdVersionsVersionIdTypeFilesGetQuery: t.Object({ format: t.Optional(t.Literal('zip')) }),
  toolsIdVersionsVersionIdTypeFilesGetResponse200: t.Array(ToolFileSchema),
  toolsIdVersionsVersionIdContainerfileGetParams: t.Object({
    id: t.String(),
    version_id: t.String(),
  }),
  toolsIdVersionsVersionIdContainerfileGetResponse200: t.Array(FileWrapperSchema),
} as const

export type ToolsModel = { [k in keyof typeof ToolsModel]: UnwrapSchema<(typeof ToolsModel)[k]> }
