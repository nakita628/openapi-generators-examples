import { t, type UnwrapSchema } from 'elysia'

export const PullrequestsModel = {
  getPullrequestsBySelected_userParams: t.Object({ selected_user: t.String() }),
  getPullrequestsBySelected_userQuery: t.Object({
    state: t.Optional(
      t.UnionEnum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'], { default: undefined }),
    ),
  }),
} as const

export type PullrequestsModel = {
  [k in keyof typeof PullrequestsModel]: UnwrapSchema<(typeof PullrequestsModel)[k]>
}
