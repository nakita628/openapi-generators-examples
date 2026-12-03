import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  NextPageSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const goalRelationshipsHandler = new Hono()
  .get(
    '/goal_relationships/:goal_relationship_gid',
    describeRoute({
      summary: 'Get a goal relationship',
      description:
        'Returns the complete updated goal relationship record for a single goal relationship.',
      tags: ['Goal relationships'],
      operationId: 'getGoalRelationship',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for the goal relationship.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ goal_relationship_gid: z.string() })),
    validator(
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
    describeRoute({
      summary: 'Update a goal relationship',
      description:
        'An existing goal relationship can be updated by making a PUT request on the URL for\nthat goal relationship. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal relationship record.',
      tags: ['Goal relationships'],
      operationId: 'updateGoalRelationship',
      responses: {
        '200': {
          description: 'Successfully updated the goal relationship.',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', z.object({ goal_relationship_gid: z.string() })),
    validator(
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
    validator('json', z.object({ data: GoalRelationshipRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/goal_relationships',
    describeRoute({
      summary: 'Get goal relationships',
      description: 'Returns compact goal relationship records.',
      tags: ['Goal relationships'],
      operationId: 'getGoalRelationships',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested goal relationships.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z.array(GoalRelationshipCompactSchema).exactOptional(),
                  next_page: NextPageSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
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
