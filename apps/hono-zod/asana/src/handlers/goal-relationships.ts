import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GoalRelationshipRequestSchema } from '../components'

export const goalRelationshipsHandler = new Hono()
  .get(
    '/goal_relationships/:goal_relationship_gid',
    sValidator('param', z.object({ goal_relationship_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'contribution_weight',
                'resource_subtype',
                'supported_goal',
                'supported_goal.name',
                'supported_goal.owner',
                'supported_goal.owner.name',
                'supporting_resource',
                'supporting_resource.name',
                'supporting_resource.resource_subtype',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/goal_relationships/:goal_relationship_gid',
    sValidator('param', z.object({ goal_relationship_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'contribution_weight',
                'resource_subtype',
                'supported_goal',
                'supported_goal.name',
                'supported_goal.owner',
                'supported_goal.owner.name',
                'supporting_resource',
                'supporting_resource.name',
                'supporting_resource.resource_subtype',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: GoalRelationshipRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/goal_relationships',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        supported_goal: z.string(),
        resource_subtype: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
