import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  putFilesByFilenameParams: t.Object({ filename: t.String() }),
  putFilesByFilenameBody: t.Uint8Array(),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
