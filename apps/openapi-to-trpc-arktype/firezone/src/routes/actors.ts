import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActorCreateRequestSchema,
  ActorResponseSchema,
  ActorsResponseSchema,
  ClientTokenCreateResponseSchema,
  ClientTokenCreateSchema,
  ClientTokenListResponseSchema,
  ClientTokenShowResponseSchema,
  DeletedClientTokenResponseSchema,
  DeletedClientTokensResponseSchema,
  ExternalIdentityListResponseSchema,
  ExternalIdentityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const actorsRouter = t.router({
  getActorsActorIdExternalIdentities: t.procedure
    .input(
      type({
        actor_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
      }),
    )
    .output(ExternalIdentityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ActorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActorsId: t.procedure
    .input(
      type({
        id: 'string',
        actor: type({
          'allow_email_otp_sign_in?': type('boolean').describe('Allow Email OTP Sign In'),
          'email?': type('string | null').describe('Actor Email. Optional for service accounts.'),
          'is_disabled?': type('boolean').describe(
            "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
          ),
          'name?': type('string').describe('Actor Name'),
          'type?': type("'account_user' | 'service_account'").describe(
            'Actor Type. Users can only be promoted to admin in the portal.',
          ),
        }),
      }),
    )
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActorsId: t.procedure
    .input(
      type({
        id: 'string',
        actor: type({
          'allow_email_otp_sign_in?': type('boolean').describe('Allow Email OTP Sign In'),
          'email?': type('string | null').describe('Actor Email. Optional for service accounts.'),
          'is_disabled?': type('boolean').describe(
            "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
          ),
          'name?': type('string').describe('Actor Name'),
          'type?': type("'account_user' | 'service_account'").describe(
            'Actor Type. Users can only be promoted to admin in the portal.',
          ),
        }),
      }),
    )
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokens: t.procedure
    .input(
      type({
        actor_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
      }),
    )
    .output(ClientTokenListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActorsActorIdClientTokens: t.procedure
    .input(type({ actor_id: 'string', client_token: ClientTokenCreateSchema }))
    .output(ClientTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokens: t.procedure
    .input(type({ actor_id: 'string' }))
    .output(DeletedClientTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdClientTokensId: t.procedure
    .input(type({ actor_id: 'string', id: 'string' }))
    .output(ClientTokenShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdClientTokensId: t.procedure
    .input(type({ actor_id: 'string', id: 'string' }))
    .output(DeletedClientTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActorsActorIdExternalIdentitiesId: t.procedure
    .input(type({ actor_id: 'string', id: 'string' }))
    .output(ExternalIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActorsActorIdExternalIdentitiesId: t.procedure
    .input(type({ actor_id: 'string', id: 'string' }))
    .output(ExternalIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActors: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
        'email?': 'string',
        'type?': 'string',
      }),
    )
    .output(ActorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActors: t.procedure
    .input(ActorCreateRequestSchema)
    .output(ActorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
