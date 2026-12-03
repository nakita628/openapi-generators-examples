import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivitiesSchema,
  CompleteUserSchema,
  ConnectionSchema,
  ConnectionsSchema,
  PlaylistSchema,
  PlaylistsArraySchema,
  TrackSchema,
  TracksListSchema,
  TracksSchema,
  UserSchema,
  UsersListSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(CompleteUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeActivities: t.procedure
    .input(
      type({
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesAllOwn: t.procedure
    .input(
      type({
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesTracks: t.procedure
    .input(
      type({
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnections: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
      }),
    )
    .output(ConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnectionsConnectionId: t.procedure
    .input(type({ connection_id: 'number.integer' }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavoritesIds: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 200' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowers: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 200' }))
    .output(type(UsersSchema).or(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowersFollowerId: t.procedure
    .input(type({ follower_id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowings: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
      }),
    )
    .output(type(UsersSchema).or(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsTracks: t.procedure
    .input(
      type({
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
      }),
    )
    .output(TracksListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsUserId: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeFollowingsUserId: t.procedure
    .input(type({ user_id: 'number.integer' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeFollowingsUserId: t.procedure.input(type({ user_id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeLikesTracks: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylists: t.procedure
    .input(type({ 'limit?': 'number.integer >= 1 & number.integer <= 200' }))
    .output(PlaylistsArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylistsPlaylistId: t.procedure
    .input(type({ playlist_id: 'number.integer' }))
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracks: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracksTrackId: t.procedure
    .input(type({ track_id: 'number.integer' }))
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
