import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const ActivemembershipsModel = {
  MembershipsActiveParams: t.Object({ format: t.UnionEnum(['xml', 'json'], { default: 'xml' }) }),
  MembershipsActiveResponse200: t.Array(MembershipSchema),
} as const

export type ActivemembershipsModel = {
  [k in keyof typeof ActivemembershipsModel]: UnwrapSchema<(typeof ActivemembershipsModel)[k]>
}
