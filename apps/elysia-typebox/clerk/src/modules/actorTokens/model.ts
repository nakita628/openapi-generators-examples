import { t, type UnwrapSchema } from 'elysia'

export const ActorTokensModel = {
  CreateActorTokenBody: t.Object(
    {
      user_id: t.String({ description: 'The ID of the user being impersonated.' }),
      actor: t.Object(
        {
          sub: t.String({ description: 'The ID of the actor.' }),
          type: t.Optional(
            t.String({
              description:
                'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
            }),
          ),
        },
        {
          example: { sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' },
          description:
            'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
        },
      ),
      expires_in_seconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
          default: 3600,
        }),
      ),
      session_max_duration_in_seconds: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
          default: 1800,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  RevokeActorTokenParams: t.Object({ actor_token_id: t.String() }),
} as const

export type ActorTokensModel = {
  [k in keyof typeof ActorTokensModel]: UnwrapSchema<(typeof ActorTokensModel)[k]>
}
