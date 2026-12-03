import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  GoalAddSupportingRelationshipRequestSchema,
  GoalCompactSchema,
  GoalMetricBaseSchema,
  GoalMetricCurrentValueRequestSchema,
  GoalRelationshipResponseSchema,
  GoalRemoveSupportingRelationshipRequestSchema,
  GoalRequestSchema,
  GoalResponseSchema,
  TaskAddFollowersRequestSchema,
} from '../../components/schemas'

export const GoalsModel = {
  getGoalsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    portfolio: t.Optional(t.String()),
    project: t.Optional(t.String()),
    is_workspace_level: t.Optional(t.Boolean()),
    team: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    time_periods: t.Optional(t.Array(t.String())),
  }),
  getGoalsResponse200: t.Object({ data: t.Optional(t.Array(GoalCompactSchema)) }),
  createGoalQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  createGoalBody: t.Object({ data: t.Optional(GoalRequestSchema) }),
  createGoalResponse201: t.Object({ data: t.Optional(GoalResponseSchema) }),
  getGoalParams: t.Object({ goal_gid: t.String() }),
  getGoalQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getGoalResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
  updateGoalParams: t.Object({ goal_gid: t.String() }),
  updateGoalQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateGoalBody: t.Object({ data: t.Optional(GoalRequestSchema) }),
  updateGoalResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
  deleteGoalParams: t.Object({ goal_gid: t.String() }),
  deleteGoalQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteGoalResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  addFollowersParams: t.Object({ goal_gid: t.String() }),
  addFollowersQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addFollowersBody: t.Object({ data: t.Optional(TaskAddFollowersRequestSchema) }),
  addFollowersResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
  addSupportingRelationshipParams: t.Object({ goal_gid: t.String() }),
  addSupportingRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addSupportingRelationshipBody: t.Object({
    data: t.Optional(GoalAddSupportingRelationshipRequestSchema),
  }),
  addSupportingRelationshipResponse200: t.Object({
    data: t.Optional(GoalRelationshipResponseSchema),
  }),
  getParentGoalsForGoalParams: t.Object({ goal_gid: t.String() }),
  getParentGoalsForGoalQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getParentGoalsForGoalResponse200: t.Object({ data: t.Optional(t.Array(GoalCompactSchema)) }),
  removeFollowersParams: t.Object({ goal_gid: t.String() }),
  removeFollowersQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  removeFollowersBody: t.Object({ data: t.Optional(TaskAddFollowersRequestSchema) }),
  removeFollowersResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
  removeSupportingRelationshipParams: t.Object({ goal_gid: t.String() }),
  removeSupportingRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  removeSupportingRelationshipBody: t.Object({
    data: t.Optional(GoalRemoveSupportingRelationshipRequestSchema),
  }),
  removeSupportingRelationshipResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  createGoalMetricParams: t.Object({ goal_gid: t.String() }),
  createGoalMetricQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createGoalMetricBody: t.Object({ data: t.Optional(GoalMetricBaseSchema) }),
  createGoalMetricResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
  updateGoalMetricParams: t.Object({ goal_gid: t.String() }),
  updateGoalMetricQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateGoalMetricBody: t.Object({ data: t.Optional(GoalMetricCurrentValueRequestSchema) }),
  updateGoalMetricResponse200: t.Object({ data: t.Optional(GoalResponseSchema) }),
} as const

export type GoalsModel = { [k in keyof typeof GoalsModel]: UnwrapSchema<(typeof GoalsModel)[k]> }
