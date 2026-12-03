import { t, type UnwrapSchema } from 'elysia'
import { FileSchema } from '../../components/schemas'

export const GetfileModel = {
  postGetFileBody: t.Object({
    file_id: t.String({ description: 'File identifier to get info about' }),
  }),
  postGetFileResponse200: t.Object({ ok: t.Boolean({ default: true }), result: FileSchema }),
} as const

export type GetfileModel = {
  [k in keyof typeof GetfileModel]: UnwrapSchema<(typeof GetfileModel)[k]>
}
