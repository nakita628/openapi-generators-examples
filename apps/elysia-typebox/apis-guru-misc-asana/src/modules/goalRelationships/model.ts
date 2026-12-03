import { t, type UnwrapSchema } from 'elysia'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
} from '../../components/schemas'

export const GoalRelationshipsModel = {
  getGoalRelationshipsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    supported_goal: t.String(),
    resource_subtype: t.Optional(t.String()),
  }),
  getGoalRelationshipsResponse200: t.Object({
    data: t.Optional(t.Array(GoalRelationshipCompactSchema)),
  }),
  getGoalRelationshipParams: t.Object({ goal_relationship_gid: t.String() }),
  getGoalRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getGoalRelationshipResponse200: t.Object({ data: t.Optional(GoalRelationshipResponseSchema) }),
  updateGoalRelationshipParams: t.Object({ goal_relationship_gid: t.String() }),
  updateGoalRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateGoalRelationshipBody: t.Object({ data: t.Optional(GoalRelationshipRequestSchema) }),
  updateGoalRelationshipResponse200: t.Object({ data: t.Optional(GoalRelationshipResponseSchema) }),
} as const

export type GoalRelationshipsModel = {
  [k in keyof typeof GoalRelationshipsModel]: UnwrapSchema<(typeof GoalRelationshipsModel)[k]>
}
