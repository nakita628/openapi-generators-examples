import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  PaymentRequiredResponse,
  FeatureNotEnabledResponse,
  ActorTokenResponse,
} from '../components'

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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            user_id: Schema.String.annotate({
              description: 'The ID of the user being impersonated.',
            }),
            actor: Schema.Struct({
              sub: Schema.String.annotate({ description: 'The ID of the actor.' }),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
                }),
              ),
            }).annotate({
              description:
                'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
              jsonSchemaExamples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }],
            }),
            expires_in_seconds: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
              .annotate({
                description:
                  'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
              }),
            session_max_duration_in_seconds: Schema.Number.check(Schema.isInt())
              .pipe(Schema.withDecodingDefault(Effect.succeed(1800)))
              .annotate({
                description:
                  'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'user_id',
                'actor',
                'expires_in_seconds',
                'session_max_duration_in_seconds',
              ].includes(key),
            ),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actor_token_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
