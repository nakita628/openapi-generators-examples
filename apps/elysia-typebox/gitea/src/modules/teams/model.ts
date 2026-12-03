import { t, type UnwrapSchema } from 'elysia'
import { ActivitySchema, RepositorySchema, UserSchema } from '../../components/schemas'

export const TeamsModel = {
  orgGetTeamParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  orgDeleteTeamParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  orgEditTeamParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  orgListTeamActivityFeedsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  orgListTeamActivityFeedsQuery: t.Object({
    date: t.Optional(t.Date()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  orgListTeamActivityFeedsResponse200: t.Array(ActivitySchema),
  orgListTeamMembersParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  orgListTeamMembersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  orgListTeamMembersResponse200: t.Array(UserSchema),
  orgListTeamMemberParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    username: t.String(),
  }),
  orgAddTeamMemberParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    username: t.String(),
  }),
  orgRemoveTeamMemberParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    username: t.String(),
  }),
  orgListTeamReposParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  orgListTeamReposQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  orgListTeamReposResponse200: t.Array(RepositorySchema),
  orgListTeamRepoParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    org: t.String(),
    repo: t.String(),
  }),
  orgAddTeamRepositoryParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    org: t.String(),
    repo: t.String(),
  }),
  orgRemoveTeamRepositoryParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    org: t.String(),
    repo: t.String(),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
