import { t, type UnwrapSchema } from 'elysia'

export const FileModel = {
  file_downloadParams: t.Object({
    file_id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type FileModel = { [k in keyof typeof FileModel]: UnwrapSchema<(typeof FileModel)[k]> }
