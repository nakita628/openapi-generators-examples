import { t, type UnwrapSchema } from 'elysia'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  NextPageSchema,
} from '../../components/schemas'

export const GoalRelationshipsModel = {
  getGoalRelationshipParams: t.Object({ goal_relationship_gid: t.String() }),
  getGoalRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'contribution_weight',
            'resource_subtype',
            'supported_goal',
            'supported_goal.name',
            'supported_goal.owner',
            'supported_goal.owner.name',
            'supporting_resource',
            'supporting_resource.name',
            'supporting_resource.resource_subtype',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getGoalRelationshipResponse200: t.Object({ data: t.Optional(GoalRelationshipResponseSchema) }),
  updateGoalRelationshipParams: t.Object({ goal_relationship_gid: t.String() }),
  updateGoalRelationshipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'contribution_weight',
            'resource_subtype',
            'supported_goal',
            'supported_goal.name',
            'supported_goal.owner',
            'supported_goal.owner.name',
            'supporting_resource',
            'supporting_resource.name',
            'supporting_resource.resource_subtype',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateGoalRelationshipBody: t.Object({ data: t.Optional(GoalRelationshipRequestSchema) }),
  updateGoalRelationshipResponse200: t.Object({ data: t.Optional(GoalRelationshipResponseSchema) }),
  getGoalRelationshipsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    supported_goal: t.String(),
    resource_subtype: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'contribution_weight',
            'offset',
            'path',
            'resource_subtype',
            'supported_goal',
            'supported_goal.name',
            'supported_goal.owner',
            'supported_goal.owner.name',
            'supporting_resource',
            'supporting_resource.name',
            'supporting_resource.resource_subtype',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getGoalRelationshipsResponse200: t.Object({
    data: t.Optional(t.Array(GoalRelationshipCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
} as const

export type GoalRelationshipsModel = {
  [k in keyof typeof GoalRelationshipsModel]: UnwrapSchema<(typeof GoalRelationshipsModel)[k]>
}
