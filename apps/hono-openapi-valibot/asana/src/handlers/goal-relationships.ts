import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.partial(v.object({ data: GoalRelationshipResponseSchema }))),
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
            v.array(
              v.picklist([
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
          ),
        }),
      ),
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
              schema: resolver(v.partial(v.object({ data: GoalRelationshipResponseSchema }))),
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
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: GoalRelationshipRequestSchema }))),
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
                v.partial(
                  v.object({
                    data: v.array(GoalRelationshipCompactSchema),
                    next_page: NextPageSchema,
                  }),
                ),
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
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        offset: v.optional(v.string()),
        supported_goal: v.string(),
        resource_subtype: v.optional(v.string()),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
