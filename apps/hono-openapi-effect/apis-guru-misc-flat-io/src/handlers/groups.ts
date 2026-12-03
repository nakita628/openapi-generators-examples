import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GroupDetailsSchema)) },
          },
          description: 'The group details',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/scores',
    describeRoute({
      description: 'Get the list of scores shared with a group.\n',
      operationId: 'getGroupScores',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema))),
            },
          },
          description: "The group's scores",
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "List group's scores",
      tags: ['Group', 'Score'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    describeRoute({
      operationId: 'listGroupUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserPublicSchema))),
            },
          },
          description: 'The list of users member of the group',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FlatErrorResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(
            Schema.Literals(['googleClassroom', 'microsoftGraph', 'clever']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
