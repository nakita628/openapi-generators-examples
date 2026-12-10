import { t, type UnwrapSchema } from 'elysia'

export const ImportModel = {
  importSnapshotBody: t.Form(
    { file: t.File({ description: 'The repository snapshot file' }) },
    { description: 'Upload of a repository snapshot file' },
  ),
} as const

export type ImportModel = { [k in keyof typeof ImportModel]: UnwrapSchema<(typeof ImportModel)[k]> }
