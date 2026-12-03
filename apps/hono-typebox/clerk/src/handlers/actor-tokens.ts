import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actorTokensHandler = new Hono()
  .post(
    '/actor_tokens',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actor_tokens/:actor_token_id/revoke',
    tbValidator('param', Type.Object({ actor_token_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
