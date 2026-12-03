import { t, type UnwrapSchema } from 'elysia'

export const NotesModel = {
  postNotesConvertV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type NotesModel = { [k in keyof typeof NotesModel]: UnwrapSchema<(typeof NotesModel)[k]> }
