import { Elysia } from 'elysia'
import {
  NiCallerIdentitySchema,
  NiCurrentCarrierPropertiesSchema,
  NiInitialCarrierPropertiesSchema,
  NiRealtimeDataSchema,
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
  NiRoamingSchema,
  NiStandardAdvancedStatusSchema,
} from '../../components/schemas'
import { AdvancedModel } from './model'

export const advanced = new Elysia()
  .model({
    NiCallerIdentity: NiCallerIdentitySchema,
    NiCurrentCarrierProperties: NiCurrentCarrierPropertiesSchema,
    NiInitialCarrierProperties: NiInitialCarrierPropertiesSchema,
    NiRealtimeData: NiRealtimeDataSchema,
    NiResponseAsync: NiResponseAsyncSchema,
    NiResponseJsonAdvancedRoamingUnknown: NiResponseJsonAdvancedRoamingUnknownSchema,
    NiResponseJsonAdvancedSync: NiResponseJsonAdvancedSyncSchema,
    NiRoaming: NiRoamingSchema,
    NiStandardAdvancedStatus: NiStandardAdvancedStatusSchema,
  })
  .get('/advanced/async/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdvancedModel.getNumberInsightAsyncParams,
    query: AdvancedModel.getNumberInsightAsyncQuery,
    response: { 200: AdvancedModel.getNumberInsightAsyncResponse200 },
    detail: {
      tags: [],
      summary: 'Advanced Number Insight (async)',
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAsync',
    },
  })
  .get('/advanced/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdvancedModel.getNumberInsightAdvancedParams,
    query: AdvancedModel.getNumberInsightAdvancedQuery,
    response: { 200: AdvancedModel.getNumberInsightAdvancedResponse200 },
    detail: {
      tags: [],
      summary: 'Advanced Number Insight (sync)',
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAdvanced',
    },
  })
