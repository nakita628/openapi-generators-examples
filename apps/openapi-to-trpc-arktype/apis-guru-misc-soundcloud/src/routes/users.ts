import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommentsListSchema,
  CompleteUserSchema,
  PlaylistsArraySchema,
  PlaylistsSchema,
  TracksListSchema,
  TracksSchema,
  UsersListSchema,
  UsersSchema,
  WebProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        q: 'string',
        'ids?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(UsersSchema).or(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdComments: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
      }),
    )
    .output(CommentsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFavorites: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      type({ user_id: 'number.integer', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(type(UsersSchema).or(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowings: t.procedure
    .input(
      type({ user_id: 'number.integer', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(type(UsersSchema).or(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingsFollowingId: t.procedure
    .input(type({ user_id: 'number.integer', following_id: 'number.integer' }))
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesTracks: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPlaylists: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(PlaylistsSchema).or(PlaylistsArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTracks: t.procedure
    .input(
      type({
        user_id: 'number.integer',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWebProfiles: t.procedure
    .input(
      type({ user_id: 'number.integer', 'limit?': 'number.integer >= 1 & number.integer <= 200' }),
    )
    .output(WebProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
