import { t, type UnwrapSchema } from 'elysia'
import { ToolClassSchema } from '../../components/schemas'

export const ToolclassesModel = { toolClassesGetResponse200: t.Array(ToolClassSchema) } as const

export type ToolclassesModel = {
  [k in keyof typeof ToolclassesModel]: UnwrapSchema<(typeof ToolclassesModel)[k]>
}
