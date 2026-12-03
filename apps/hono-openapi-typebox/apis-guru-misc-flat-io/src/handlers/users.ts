import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FlatErrorResponseSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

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

export const usersHandler = new Hono()
  .get(
    '/users/:user',
    describeRoute({
      description: 'Get a public profile of a Flat User.\n',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserPublicSchema)) },
          },
          description: 'The user public details',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
      summary: 'Get a public user profile',
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/likes',
    describeRoute({
      operationId: 'gerUserLikes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreDetailsSchema))),
            },
          },
          description: 'List of liked scores',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['account.public_profile'] }],
      summary: 'List liked scores',
      tags: ['User', 'Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/scores',
    describeRoute({
      description:
        'Get the list of public scores owned by a User.\n\n**DEPRECATED**: Please note that the current behavior will be deprecrated on **2019-01-01**.\nThis method will no longer list private and shared scores, but only public scores of a Flat account.\nIf you want to access to private scores, please use the [Collections API](#tag/Collection) instead.\n',
      operationId: 'getUserScores',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreDetailsSchema))),
            },
          },
          description: 'The user scores',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "List user's scores",
      tags: ['User', 'Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ parent: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
