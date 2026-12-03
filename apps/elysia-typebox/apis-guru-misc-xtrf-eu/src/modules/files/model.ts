import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = { uploadFileBody: t.Form({ file: t.Optional(t.File()) }) } as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
