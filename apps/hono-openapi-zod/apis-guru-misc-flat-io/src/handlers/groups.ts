import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FlatErrorResponseSchema,
  GroupDetailsSchema,
  ScoreDetailsSchema,
  UserPublicSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/:group',
    describeRoute({
      operationId: 'getGroupDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupDetailsSchema) } },
          description: 'The group details',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [
        {
          OAuth2: [
            'edu.admin',
            'edu.admin.users',
            'edu.admin.users.readonly',
            'edu.classes',
            'edu.classes.readonly',
          ],
        },
      ],
      summary: 'Get group information',
      tags: ['Group'],
    }),
    validator('param', z.object({ group: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/scores',
    describeRoute({
      description: 'Get the list of scores shared with a group.\n',
      operationId: 'getGroupScores',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ScoreDetailsSchema)) } },
          description: "The group's scores",
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "List group's scores",
      tags: ['Group', 'Score'],
    }),
    validator('param', z.object({ group: z.string() })),
    validator('query', z.object({ parent: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    describeRoute({
      operationId: 'listGroupUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(UserPublicSchema)) } },
          description: 'The list of users member of the group',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [
        {
          OAuth2: [
            'edu.admin',
            'edu.admin.users',
            'edu.admin.users.readonly',
            'edu.classes',
            'edu.classes.readonly',
          ],
        },
      ],
      summary: "List group's users",
      tags: ['Group'],
    }),
    validator('param', z.object({ group: z.string() })),
    validator(
      'query',
      z.object({ source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
