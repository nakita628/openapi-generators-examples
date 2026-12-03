import { Elysia } from 'elysia'
import {
  CompleteOTAUpdateSchema,
  ErrorSchema,
  ErrorsSchema,
  MobileOperatorNetworkPreferencesResponseSchema,
  MobileOperatorNetworksPreferencesResponseSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../../components/schemas'
import { OtaUpdatesModel } from './model'

export const otaUpdates = new Elysia()
  .model({
    CompleteOTAUpdate: CompleteOTAUpdateSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MobileOperatorNetworkPreferencesResponse: MobileOperatorNetworkPreferencesResponseSchema,
    MobileOperatorNetworksPreferencesResponse: MobileOperatorNetworksPreferencesResponseSchema,
    PaginationMeta: PaginationMetaSchema,
    SimplifiedOTAUpdate: SimplifiedOTAUpdateSchema,
  })
  .get('/ota_updates', ({ query }) => { throw new Error('Not implemented') }, {
    query: OtaUpdatesModel.OTAUpdatesListQuery,
    response: { 200: OtaUpdatesModel.OTAUpdatesListResponse200, default: 'Errors' },
    detail: { tags: ['OTA updates'], summary: 'List OTA updates', operationId: 'OTAUpdatesList' },
  })
  .get('/ota_updates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OtaUpdatesModel.OTAUpdateGETParams,
    response: { 200: OtaUpdatesModel.OTAUpdateGETResponse200, default: 'Errors' },
    detail: {
      tags: ['OTA updates'],
      summary: 'Get OTA update',
      description: 'This API returns the details of an Over the Air (OTA) update.',
      operationId: 'OTAUpdateGET',
    },
  })
