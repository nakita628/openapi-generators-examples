import { Elysia, t } from 'elysia'
import {
  BatchPortalEntrySchema,
  FlagPutRequestSchema,
  FlagResponseSchema,
  FlagsForAppResponseSchema,
  PortalFlagStateBatchDeleteRequestSchema,
  PortalFlagStateBatchPutRequestSchema,
  PortalFlagStateBatchResponseSchema,
  PortalFlagStatePutRequestSchema,
  PortalFlagStateResponseSchema,
} from '../../components/schemas'
import { FeatureFlagsModel } from './model'

export const featureFlags = new Elysia()
  .model({
    BatchPortalEntry: BatchPortalEntrySchema,
    FlagPutRequest: FlagPutRequestSchema,
    FlagResponse: FlagResponseSchema,
    FlagsForAppResponse: FlagsForAppResponseSchema,
    PortalFlagStateBatchDeleteRequest: PortalFlagStateBatchDeleteRequestSchema,
    PortalFlagStateBatchPutRequest: PortalFlagStateBatchPutRequestSchema,
    PortalFlagStateBatchResponse: PortalFlagStateBatchResponseSchema,
    PortalFlagStatePutRequest: PortalFlagStatePutRequestSchema,
    PortalFlagStateResponse: PortalFlagStateResponseSchema,
  })
  .get('/feature-flags/2026-09/:appId/flags/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.getFeatureFlags202609AppIdFlagsAllFeatureFlagsV3AppIdFlagsAllParams,
    response: { 200: 'FlagsForAppResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Flags',
      description:
        "Retrieve all feature flags associated with a specific application in your HubSpot account. This endpoint is useful for developers who need to manage or audit feature flags for their applications. It requires the application ID to identify which application's flags to list.",
      operationId:
        'get-/feature-flags/2026-09/{appId}/flags/all_/feature-flags/v3/{appId}/flags/all',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/feature-flags/2026-09/:appId/flags/:flagName', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.getFeatureFlags202609AppIdFlagsFlagNameParams,
    response: { 200: 'FlagResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: "Retrieve an app's feature flags",
      description:
        "Retrieve the current status of the app's feature flags. No request body is included.",
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .put('/feature-flags/2026-09/:appId/flags/:flagName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.putFeatureFlags202609AppIdFlagsFlagNameParams,
    body: 'FlagPutRequest',
    response: { 200: 'FlagResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: "Set an app's feature flag",
      description:
        "Set a feature flag for an app. For example, update the `hs-hide-crm-cards` flag's `defaultState` to `ON` to hide classic CRM cards from new installs.",
      operationId: 'put-/feature-flags/2026-09/{appId}/flags/{flagName}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/feature-flags/2026-09/:appId/flags/:flagName', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.deleteFeatureFlags202609AppIdFlagsFlagNameParams,
    response: { 200: 'FlagResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: "Delete an app's feature flag",
      description:
        'Delete a feature flag in an app.  For example, delete the `hs-release-app-cards` flag after all accounts have been migrated.',
      operationId: 'delete-/feature-flags/2026-09/{appId}/flags/{flagName}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/feature-flags/2026-09/:appId/flags/:flagName/portals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.getFeatureFlags202609AppIdFlagsFlagNamePortalsParams,
    query: FeatureFlagsModel.getFeatureFlags202609AppIdFlagsFlagNamePortalsQuery,
    response: { 200: 'PortalFlagStateBatchResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve accounts with a set flag state',
      description:
        'Retrieve a list of HubSpot accounts with an account-level flag setting for the specified app. No request body is included.',
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}/portals',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/delete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: FeatureFlagsModel.postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchDeleteParams,
      body: 'PortalFlagStateBatchDeleteRequest',
      response: { 200: 'PortalFlagStateBatchResponse', default: t.Void() },
      detail: {
        tags: ['Batch'],
        summary: 'Batch delete account flag state',
        description:
          'Delete an account-level flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
        operationId: 'post-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/delete',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .post(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/upsert',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: FeatureFlagsModel.postFeatureFlags202609AppIdFlagsFlagNamePortalsBatchUpsertParams,
      body: 'PortalFlagStateBatchPutRequest',
      response: { 200: 'PortalFlagStateBatchResponse', default: t.Void() },
      detail: {
        tags: ['Batch'],
        summary: 'Batch set account flag state',
        description:
          'Set the portal flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
        operationId: 'post-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/upsert',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .get('/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.getFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams,
    response: { 200: 'PortalFlagStateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve account flag state',
      description: 'Retrieve the account-level flag state of a specific HubSpot account.',
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
      security: [{ developer_hapikey: [] }],
    },
  })
  .put(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: FeatureFlagsModel.putFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams,
      body: 'PortalFlagStatePutRequest',
      response: { 200: 'PortalFlagStateResponse', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Set an account flag state',
        description: 'Specify an account-level flag state for a specific HubSpot account.',
        operationId: 'put-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
        security: [{ developer_hapikey: [] }],
      },
    },
  )
  .delete('/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeatureFlagsModel.deleteFeatureFlags202609AppIdFlagsFlagNamePortalsPortalIdParams,
    response: { 200: 'PortalFlagStateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete an account flag state',
      description:
        'Delete an account-level flag state for a specific HubSpot account. No request body is included.',
      operationId: 'delete-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
      security: [{ developer_hapikey: [] }],
    },
  })
