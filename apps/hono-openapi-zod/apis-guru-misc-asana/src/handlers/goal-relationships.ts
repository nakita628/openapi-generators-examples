import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const goalRelationshipsHandler = new Hono()
  .get(
    '/goal_relationships',
    describeRoute({
      description: 'Returns compact goal relationship records.',
      operationId: 'getGoalRelationships',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(GoalRelationshipCompactSchema).exactOptional() }),
              ),
            },
          },
          description: 'Successfully retrieved the requested goal relationships.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get goal relationships',
      tags: ['Goal relationships'],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        supported_goal: z.string(),
        resource_subtype: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/goal_relationships/:goal_relationship_gid',
    describeRoute({
      description:
        'Returns the complete updated goal relationship record for a single goal relationship.',
      operationId: 'getGoalRelationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully retrieved the record for the goal relationship.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a goal relationship',
      tags: ['Goal relationships'],
    }),
    validator('param', z.object({ goal_relationship_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/goal_relationships/:goal_relationship_gid',
    describeRoute({
      description:
        'An existing goal relationship can be updated by making a PUT request on the URL for\nthat goal relationship. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal relationship record.',
      operationId: 'updateGoalRelationship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully updated the goal relationship.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a goal relationship',
      tags: ['Goal relationships'],
    }),
    validator('param', z.object({ goal_relationship_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: GoalRelationshipRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
