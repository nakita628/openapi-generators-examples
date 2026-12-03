import { Elysia } from 'elysia'
import { ActorTokenSchema, ClerkErrorSchema, ClerkErrorsSchema } from '../../components/schemas'
import { ActorTokensModel } from './model'

export const actorTokens = new Elysia()
  .model({
    ActorToken: ActorTokenSchema,
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
  })
  .post('/actor_tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: ActorTokensModel.CreateActorTokenBody,
    response: {
      200: 'ActorToken',
      400: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Actor Tokens'],
      summary: 'Create actor token',
      description:
        'Create an actor token that can be used to impersonate the given user.\nThe `actor` parameter needs to include at least a "sub" key whose value is the ID of the actor (impersonating) user.',
      operationId: 'CreateActorToken',
    },
  })
  .post('/actor_tokens/:actor_token_id/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActorTokensModel.RevokeActorTokenParams,
    response: { 200: 'ActorToken', 400: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Actor Tokens'],
      summary: 'Revoke actor token',
      description: 'Revokes a pending actor token.',
      operationId: 'RevokeActorToken',
    },
  })
