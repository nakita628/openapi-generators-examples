import { t, type UnwrapSchema } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'

export const ReceivedDocumentsModel = {
  create_received_documentResponse422: t.Array(ErrorModelSchema),
  get_received_documentParams: t.Object({ guid: t.String({ format: 'uuid' }), format: t.String() }),
  get_received_documentQuery: t.Object({
    syntax: t.UnionEnum(['json', 'original'], { default: 'json' }),
  }),
} as const

export type ReceivedDocumentsModel = {
  [k in keyof typeof ReceivedDocumentsModel]: UnwrapSchema<(typeof ReceivedDocumentsModel)[k]>
}
