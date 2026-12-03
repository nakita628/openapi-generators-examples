import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const goalRelationshipsRouter = t.router({
  getGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      type({
        goal_relationship_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'contribution_weight' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype'",
        ).array(),
      }),
    )
    .output(type({ 'data?': GoalRelationshipResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      type({
        goal_relationship_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'contribution_weight' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype'",
        ).array(),
        'data?': GoalRelationshipRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalRelationshipResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationships: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        supported_goal: 'string',
        'resource_subtype?': 'string',
        'opt_fields?': type(
          "'contribution_weight' | 'offset' | 'path' | 'resource_subtype' | 'supported_goal' | 'supported_goal.name' | 'supported_goal.owner' | 'supported_goal.owner.name' | 'supporting_resource' | 'supporting_resource.name' | 'supporting_resource.resource_subtype' | 'uri'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(GoalRelationshipCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
