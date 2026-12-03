import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActorTokenSchema } from '../components'

const t = initTRPC.create()

export const actorTokensRouter = t.router({
  postActorTokens: t.procedure
    .input(
      type({
        user_id: type('string').describe('The ID of the user being impersonated.'),
        actor: type({
          sub: type('string').describe('The ID of the actor.'),
          'type?': type('string').describe(
            'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
          ),
          '+': 'delete',
        }).describe(
          'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
        ),
        'expires_in_seconds?': type('number.integer').describe(
          'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
        ),
        'session_max_duration_in_seconds?': type('number.integer').describe(
          'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
        ),
        '+': 'reject',
      }),
    )
    .output(ActorTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorTokensActorTokenIdRevoke: t.procedure
    .input(type({ actor_token_id: 'string' }))
    .output(ActorTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
