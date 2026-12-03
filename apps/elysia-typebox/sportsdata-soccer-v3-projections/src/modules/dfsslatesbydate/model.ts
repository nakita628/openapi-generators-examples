import { t, type UnwrapSchema } from 'elysia'
import { DfsSlateSchema } from '../../components/schemas'

export const DfsslatesbydateModel = {
  DfsSlatesByDateParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
    date: t.String(),
  }),
  DfsSlatesByDateResponse200: t.Array(DfsSlateSchema),
} as const

export type DfsslatesbydateModel = {
  [k in keyof typeof DfsslatesbydateModel]: UnwrapSchema<(typeof DfsslatesbydateModel)[k]>
}
