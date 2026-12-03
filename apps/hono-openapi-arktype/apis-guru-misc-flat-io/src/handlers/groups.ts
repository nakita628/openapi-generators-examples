import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ group: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/scores',
    describeRoute({
      description: 'Get the list of scores shared with a group.\n',
      operationId: 'getGroupScores',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ScoreDetailsSchema).array()) } },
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
    validator('param', type({ group: 'string' })),
    validator('query', type({ 'parent?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    describeRoute({
      operationId: 'listGroupUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UserPublicSchema).array()) } },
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
    validator('param', type({ group: 'string' })),
    validator('query', type({ 'source?': "'googleClassroom' | 'microsoftGraph' | 'clever'" })),
    (c) => { throw new Error('Not implemented') },
  )
