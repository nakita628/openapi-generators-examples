import { t, type UnwrapSchema } from 'elysia'
import { PortainerTagSchema } from '../../components/schemas'

export const TagsModel = {
  TagListResponse200: t.Array(PortainerTagSchema),
  TagDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
