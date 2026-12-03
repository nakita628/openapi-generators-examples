import { t, type UnwrapSchema } from 'elysia'
import { MajorProjectSchema } from '../../components/schemas'

export const MajorprojectsModel = {
  getMajorProjectsResponse200: t.Array(MajorProjectSchema),
} as const

export type MajorprojectsModel = {
  [k in keyof typeof MajorprojectsModel]: UnwrapSchema<(typeof MajorprojectsModel)[k]>
}
