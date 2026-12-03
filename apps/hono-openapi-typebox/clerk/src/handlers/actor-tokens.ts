import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  PaymentRequiredResponse,
  FeatureNotEnabledResponse,
  ActorTokenResponse,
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

export const actorTokensHandler = new Hono()
  .post(
    '/actor_tokens',
    describeRoute({
      operationId: 'CreateActorToken',
      summary: 'Create actor token',
      description:
        'Create an actor token that can be used to impersonate the given user.\nThe `actor` parameter needs to include at least a "sub" key whose value is the ID of the actor (impersonating) user.',
      tags: ['Actor Tokens'],
      responses: {
        '200': ActorTokenResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
        '403': FeatureNotEnabledResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            user_id: Type.String({ description: 'The ID of the user being impersonated.' }),
            actor: Type.Object(
              {
                sub: Type.String({ description: 'The ID of the actor.' }),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
                  }),
                ),
              },
              {
                description:
                  'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
                examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }],
              },
            ),
            expires_in_seconds: Type.Optional(
              Type.Integer({
                description:
                  'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
                default: 3600,
              }),
            ),
            session_max_duration_in_seconds: Type.Optional(
              Type.Integer({
                description:
                  'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
                default: 1800,
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actor_tokens/:actor_token_id/revoke',
    describeRoute({
      summary: 'Revoke actor token',
      description: 'Revokes a pending actor token.',
      operationId: 'RevokeActorToken',
      tags: ['Actor Tokens'],
      responses: {
        '200': ActorTokenResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ actor_token_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
