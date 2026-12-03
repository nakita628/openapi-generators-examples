import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const RecentlychangedmembershipsModel = {
  MembershipsRecentlyChangedParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    days: t.String(),
  }),
  MembershipsRecentlyChangedResponse200: t.Array(MembershipSchema),
} as const

export type RecentlychangedmembershipsModel = {
  [k in keyof typeof RecentlychangedmembershipsModel]: UnwrapSchema<
    (typeof RecentlychangedmembershipsModel)[k]
  >
}
