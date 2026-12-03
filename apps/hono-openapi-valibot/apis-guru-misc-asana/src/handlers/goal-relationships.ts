import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ data: v.array(GoalRelationshipCompactSchema) })),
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
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        supported_goal: v.string(),
        resource_subtype: v.optional(v.string()),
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
              schema: resolver(v.partial(v.object({ data: GoalRelationshipResponseSchema }))),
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
    validator('param', v.object({ goal_relationship_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: GoalRelationshipResponseSchema }))),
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
    validator('param', v.object({ goal_relationship_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: GoalRelationshipRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
