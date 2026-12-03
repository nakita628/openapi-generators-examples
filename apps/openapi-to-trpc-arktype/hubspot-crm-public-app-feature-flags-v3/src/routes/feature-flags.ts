import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchPortalEntrySchema,
  FlagResponseSchema,
  FlagsForAppResponseSchema,
  PortalFlagStateBatchResponseSchema,
  PortalFlagStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const featureFlagsRouter = t.router({
  getFeatureFlags202609AppIdFlagsAll: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(FlagsForAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
      }),
    )
    .output(FlagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        defaultState: type("'ABSENT' | 'OFF' | 'ON'").describe(
          'The state that the flag should have if there are no overrides for a particular portal',
        ),
        'overrideState?': type("'ABSENT' | 'OFF' | 'ON'").describe(
          'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
        ),
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagName: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
      }),
    )
    .output(FlagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortals: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startPortalId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDelete: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        portalIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
          .array()
          .describe(
            'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
          ),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsert: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        portalStates: type(BatchPortalEntrySchema)
          .array()
          .describe(
            'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
          ),
      }),
    )
    .output(PortalFlagStateBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        portalId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        portalId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagState: type("'ABSENT' | 'OFF' | 'ON'").describe(
          'The state that the given flag should be in for this portal',
        ),
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        flagName: 'string',
        portalId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PortalFlagStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
