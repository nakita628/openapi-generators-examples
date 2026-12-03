import { t, type UnwrapSchema } from 'elysia'

export const ArchivesModel = {
  getArchivesV20250Query: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  getArchivesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postArchivesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postArchivesV20250Body: t.Object({
    name: t.String({ example: 'Some Archive', description: 'The name of the archive.' }),
    description: t.Optional(
      t.String({
        example: 'This is an archive for important documents.',
        description: 'The description of the archive.',
      }),
    ),
    storage_policy_id: t.Optional(
      t.String({
        example: '100001',
        description: 'The ID of the storage policy that the archive is assigned to.',
      }),
    ),
  }),
  putArchivesIdV20250Params: t.Object({ archive_id: t.String() }),
  putArchivesIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  putArchivesIdV20250Body: t.Object({
    name: t.Optional(
      t.String({ example: 'Some Archive', description: 'The name of the archive.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'This is an archive for important documents.',
        description: 'The description of the archive.',
      }),
    ),
  }),
  deleteArchivesIdV20250Params: t.Object({ archive_id: t.String() }),
  deleteArchivesIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type ArchivesModel = {
  [k in keyof typeof ArchivesModel]: UnwrapSchema<(typeof ArchivesModel)[k]>
}
