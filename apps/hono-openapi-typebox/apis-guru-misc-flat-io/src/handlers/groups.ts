import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FlatErrorResponseSchema,
  GroupDetailsSchema,
  ScoreDetailsSchema,
  UserPublicSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const groupsHandler = new Hono()
  .get(
    '/groups/:group',
    describeRoute({
      operationId: 'getGroupDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupDetailsSchema)) },
          },
          description: 'The group details',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ group: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreDetailsSchema))),
            },
          },
          description: "The group's scores",
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "List group's scores",
      tags: ['Group', 'Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ group: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ parent: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(UserPublicSchema))),
            },
          },
          description: 'The list of users member of the group',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ group: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source: Type.Optional(
            Type.Union([
              Type.Literal('googleClassroom'),
              Type.Literal('microsoftGraph'),
              Type.Literal('clever'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
