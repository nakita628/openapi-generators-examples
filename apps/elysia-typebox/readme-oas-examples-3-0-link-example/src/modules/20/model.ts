import { t, type UnwrapSchema } from 'elysia'
import { PullrequestSchema, RepositorySchema } from '../../components/schemas'

export const _20Model = {
  getUserByNameParams: t.Object({ username: t.String() }),
  getRepositoriesByOwnerParams: t.Object({ username: t.String() }),
  getRepositoriesByOwnerResponse200: t.Array(RepositorySchema),
  getRepositoryParams: t.Object({ username: t.String(), slug: t.String() }),
  getPullRequestsByRepositoryParams: t.Object({ username: t.String(), slug: t.String() }),
  getPullRequestsByRepositoryQuery: t.Object({
    state: t.Optional(t.UnionEnum(['open', 'merged', 'declined'], { default: undefined })),
  }),
  getPullRequestsByRepositoryResponse200: t.Array(PullrequestSchema),
  getPullRequestsByIdParams: t.Object({ username: t.String(), slug: t.String(), pid: t.String() }),
  mergePullRequestParams: t.Object({ username: t.String(), slug: t.String(), pid: t.String() }),
} as const

export type _20Model = { [k in keyof typeof _20Model]: UnwrapSchema<(typeof _20Model)[k]> }
