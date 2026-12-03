import { t, type UnwrapSchema } from 'elysia'
import { DataAttributeSchema } from '../../components/schemas'

export const DataattributesInfoModel = {
  dataAttributesInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the data attribute.' }),
  }),
  dataAttributesInfoResponse200: t.Object({ data: t.Optional(DataAttributeSchema) }),
  dataAttributesInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DataattributesInfoModel = {
  [k in keyof typeof DataattributesInfoModel]: UnwrapSchema<(typeof DataattributesInfoModel)[k]>
}
