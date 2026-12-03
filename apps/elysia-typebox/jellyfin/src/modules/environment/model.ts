import { t, type UnwrapSchema } from 'elysia'
import { FileSystemEntryInfoSchema, ValidatePathDtoSchema } from '../../components/schemas'

export const EnvironmentModel = {
  GetDirectoryContentsQuery: t.Object({
    path: t.String(),
    includeFiles: t.Optional(t.Boolean({ default: false })),
    includeDirectories: t.Optional(t.Boolean({ default: false })),
  }),
  GetDirectoryContentsResponse200: t.Array(FileSystemEntryInfoSchema),
  GetDrivesResponse200: t.Array(FileSystemEntryInfoSchema),
  GetParentPathQuery: t.Object({ path: t.String() }),
  GetParentPathResponse200: t.String(),
  ValidatePathBody: ValidatePathDtoSchema,
} as const

export type EnvironmentModel = {
  [k in keyof typeof EnvironmentModel]: UnwrapSchema<(typeof EnvironmentModel)[k]>
}
