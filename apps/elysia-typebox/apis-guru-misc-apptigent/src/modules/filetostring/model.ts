import { t, type UnwrapSchema } from 'elysia'

export const FiletostringModel = {
  FileToStringBody: t.Form({ file: t.File({ description: 'Source file (10MB limit)' }) }),
} as const

export type FiletostringModel = {
  [k in keyof typeof FiletostringModel]: UnwrapSchema<(typeof FiletostringModel)[k]>
}
