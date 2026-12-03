import { Elysia } from 'elysia'
import {
  IXPSpecificFeatureFlagSchema,
  IXPSpecificFeatureFlagPartialSchema,
  NetworkFeatureSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  RouteServerNetworkFeatureSchema,
  RouteServerNetworkFeaturePartialSchema,
} from '../../components/schemas'
import { NetworkFeaturesModel } from './model'

export const networkFeatures = new Elysia()
  .model({
    IXPSpecificFeatureFlag: IXPSpecificFeatureFlagSchema,
    IXPSpecificFeatureFlagPartial: IXPSpecificFeatureFlagPartialSchema,
    NetworkFeature: NetworkFeatureSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    RouteServerNetworkFeature: RouteServerNetworkFeatureSchema,
    RouteServerNetworkFeaturePartial: RouteServerNetworkFeaturePartialSchema,
  })
  .get('/network-features', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkFeaturesModel.network_features_listQuery,
    response: {
      200: NetworkFeaturesModel.network_features_listResponse200,
      400: NetworkFeaturesModel.network_features_listResponse400,
      401: NetworkFeaturesModel.network_features_listResponse401,
      403: NetworkFeaturesModel.network_features_listResponse403,
    },
    detail: {
      tags: ['network-features'],
      description: 'List available network features.',
      operationId: 'network_features_list',
    },
  })
  .get('/network-features/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkFeaturesModel.network_features_readParams,
    response: {
      200: 'NetworkFeature',
      401: NetworkFeaturesModel.network_features_readResponse401,
      403: NetworkFeaturesModel.network_features_readResponse403,
      404: NetworkFeaturesModel.network_features_readResponse404,
    },
    detail: {
      tags: ['network-features'],
      description: "Get a single network feature by it's id.",
      operationId: 'network_features_read',
    },
  })
