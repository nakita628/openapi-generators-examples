import { t, type UnwrapSchema } from 'elysia'
import { TypesIndexNameSchema } from '../../components/schemas'

export const CreateFromModel = {
  indicesCreateFromParams: t.Object({ source: t.String(), dest: t.String() }),
  indicesCreateFromResponse200: t.Object({
    acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
    shards_acknowledged: t.Boolean(),
  }),
  indicesCreateFrom1Params: t.Object({ source: t.String(), dest: t.String() }),
  indicesCreateFrom1Response200: t.Object({
    acknowledged: t.Boolean(),
    index: TypesIndexNameSchema,
    shards_acknowledged: t.Boolean(),
  }),
} as const

export type CreateFromModel = {
  [k in keyof typeof CreateFromModel]: UnwrapSchema<(typeof CreateFromModel)[k]>
}
