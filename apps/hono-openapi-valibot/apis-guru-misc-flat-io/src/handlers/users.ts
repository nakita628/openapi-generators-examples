import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FlatErrorResponseSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:user',
    describeRoute({
      description: 'Get a public profile of a Flat User.\n',
      operationId: 'getUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserPublicSchema) } },
          description: 'The user public details',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
      summary: 'Get a public user profile',
      tags: ['User'],
    }),
    validator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/likes',
    describeRoute({
      operationId: 'gerUserLikes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ScoreDetailsSchema)) } },
          description: 'List of liked scores',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['account.public_profile'] }],
      summary: 'List liked scores',
      tags: ['User', 'Score'],
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'application/json': { schema: resolver(v.array(ScoreDetailsSchema)) } },
          description: 'The user scores',
        },
        default: {
          content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "List user's scores",
      tags: ['User', 'Score'],
    }),
    validator('param', v.object({ user: v.string() })),
    validator('query', v.partial(v.object({ parent: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
