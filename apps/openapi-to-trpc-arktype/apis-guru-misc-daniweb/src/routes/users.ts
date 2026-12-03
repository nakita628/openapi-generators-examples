import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointGetUsersSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPatchUsersSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'filter?': "'connections' | 'matches' | 'skipped' | 'muted'",
        'order_by?': "'id' | 'last_activity' | 'first_name' | 'last_name' | 'industry'",
        'bubbled?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInvites: t.procedure.output(EndpointPostUsersInvitesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMetadataFilters: t.procedure
    .output(EndpointPostUsersMetadataFiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersNearby: t.procedure
    .input(
      type({
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetUsersNearbySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearches: t.procedure.output(EndpointPostUsersSearchesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetUsersIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroups: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointGetUsersIDGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDGroupsMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetUsersIDGroupsMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostUsersIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadata: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetUsersIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIDMetadata: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostUsersIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDMetadataCollections: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointGetUsersIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDPositions: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'bubbled?': 'boolean',
      }),
    )
    .output(EndpointGetUsersIDPositionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIDSynergies: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetUsersIDSynergiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersIDSynergies: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPatchUsersIDSynergiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure.output(EndpointGetUsersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsers: t.procedure.output(EndpointPatchUsersSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
