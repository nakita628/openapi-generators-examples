import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActivityCreateDtoSchema,
  ActivityResponseDtoSchema,
  ActivityStatisticsResponseDtoSchema,
  ReactionLevelSchema,
  ReactionTypeSchema,
} from '../components'

export const activitiesHandler = new Hono()
  .get(
    '/activities',
    describeRoute({
      description:
        'Returns a list of activities for the selected asset or album. The activities are returned in sorted order, with the oldest activities appearing first.',
      operationId: 'getActivities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ActivityResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all activities',
      tags: ['Activities'],
    }),
    validator(
      'query',
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        level: ReactionLevelSchema.exactOptional(),
        type: ReactionTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/activities',
    describeRoute({
      description: 'Create a like or a comment for an album, or an asset in an album.',
      operationId: 'createActivity',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ActivityResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create an activity',
      tags: ['Activities'],
    }),
    validator('json', ActivityCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/activities/statistics',
    describeRoute({
      description:
        'Returns the number of likes and comments for a given album or asset in an album.',
      operationId: 'getActivityStatistics',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ActivityStatisticsResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve activity statistics',
      tags: ['Activities'],
    }),
    validator(
      'query',
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        assetId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/activities/:id',
    describeRoute({
      description: 'Removes a like or comment from a given album or asset in an album.',
      operationId: 'deleteActivity',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete an activity',
      tags: ['Activities'],
    }),
    validator(
      'param',
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
