import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const goalRelationshipsRouter = t.router({
  getGoalRelationships: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        supported_goal: 'string',
        'resource_subtype?': 'string',
      }),
    )
    .output(type({ 'data?': type(GoalRelationshipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoalRelationshipsGoalRelationshipGid: t.procedure
    .input(
      type({
        goal_relationship_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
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
        'opt_fields?': 'string[]',
        'data?': GoalRelationshipRequestSchema,
      }),
    )
    .output(type({ 'data?': GoalRelationshipResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
