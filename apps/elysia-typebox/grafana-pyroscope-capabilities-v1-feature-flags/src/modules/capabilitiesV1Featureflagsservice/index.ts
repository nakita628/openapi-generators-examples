import { Elysia } from 'elysia'
import {
  CapabilitiesV1FeatureFlagSchema,
  CapabilitiesV1GetFeatureFlagsRequestSchema,
  CapabilitiesV1GetFeatureFlagsResponseSchema,
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
} from '../../components/schemas'
import { CapabilitiesV1FeatureflagsserviceModel } from './model'

export const capabilitiesV1Featureflagsservice = new Elysia()
  .model({
    CapabilitiesV1FeatureFlag: CapabilitiesV1FeatureFlagSchema,
    CapabilitiesV1GetFeatureFlagsRequest: CapabilitiesV1GetFeatureFlagsRequestSchema,
    CapabilitiesV1GetFeatureFlagsResponse: CapabilitiesV1GetFeatureFlagsResponseSchema,
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
  })
  .post('/capabilities.v1.FeatureFlagsService/GetFeatureFlags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      CapabilitiesV1FeatureflagsserviceModel.capabilitiesV1FeatureFlagsServiceGetFeatureFlagsHeaders,
    body: 'CapabilitiesV1GetFeatureFlagsRequest',
    response: { 200: 'CapabilitiesV1GetFeatureFlagsResponse', default: 'ConnectError' },
    detail: {
      tags: ['capabilities.v1.FeatureFlagsService'],
      summary: 'Retrieve feature flags that are enabled for a particular tenant',
      description: 'Retrieve feature flags that are enabled for a particular tenant',
      operationId: 'capabilities.v1.FeatureFlagsService.GetFeatureFlags',
    },
  })
