import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
} from '../components'

const t = initTRPC.create()

export const goalsRouter = t.router({
  getGoals: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'portfolio?': 'string',
        'project?': 'string',
        'is_workspace_level?': 'boolean',
        'team?': 'string',
        'workspace?': 'string',
        'time_periods?': 'string[]',
      }),
    )
    .output(type({ 'data?': type(GoalCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoals: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'data?': GoalRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGid: t.procedure
    .input(type({ goal_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': GoalResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalsGoalGid: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': GoalRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGoalsGoalGid: t.procedure
    .input(type({ goal_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddFollowers: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': TaskAddFollowersRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidAddSupportingRelationship: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': GoalAddSupportingRelationshipRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalRelationshipResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalsGoalGidParentGoals: t.procedure
    .input(type({ goal_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': type(GoalCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveFollowers: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': TaskAddFollowersRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidRemoveSupportingRelationship: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': GoalRemoveSupportingRelationshipRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetric: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': GoalMetricBaseSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGoalsGoalGidSetMetricCurrentValue: t.procedure
    .input(
      type({
        goal_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': GoalMetricCurrentValueRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
