import { t, type UnwrapSchema } from 'elysia'
import { StadiumSchema } from '../../components/schemas'

export const StadiumsModel = {
  StadiumsParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  StadiumsResponse200: t.Array(StadiumSchema),
} as const

export type StadiumsModel = {
  [k in keyof typeof StadiumsModel]: UnwrapSchema<(typeof StadiumsModel)[k]>
}
