import { t, type UnwrapSchema } from 'elysia'
import { FileSystemEntryInfoSchema } from '../../components/schemas'

export const EnvironmentModel = {
  GetDirectoryContentsQuery: t.Object({
    path: t.String({ description: 'The path.' }),
    includeFiles: t.Optional(
      t.Boolean({
        description: 'An optional filter to include or exclude files from the results. true/false.',
        default: false,
      }),
    ),
    includeDirectories: t.Optional(
      t.Boolean({
        description:
          'An optional filter to include or exclude folders from the results. true/false.',
        default: false,
      }),
    ),
  }),
  GetDirectoryContentsResponse200: t.Array(FileSystemEntryInfoSchema),
  GetDrivesResponse200: t.Array(FileSystemEntryInfoSchema),
  GetNetworkSharesResponse200: t.Array(FileSystemEntryInfoSchema),
  GetParentPathQuery: t.Object({ path: t.String({ description: 'The path.' }) }),
  GetParentPathResponse200: t.String(),
} as const

export type EnvironmentModel = {
  [k in keyof typeof EnvironmentModel]: UnwrapSchema<(typeof EnvironmentModel)[k]>
}
