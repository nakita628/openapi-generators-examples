import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  SentinelOnePostureProviderSchema,
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
  SentinelOnePostureProviderUpdateRequestSchema,
} from '../../components/schemas'
import { SentinelonePostureProvidersModel } from './model'

export const sentinelonePostureProviders = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    SentinelOnePostureProvider: SentinelOnePostureProviderSchema,
    SentinelOnePostureProviderListResponse: SentinelOnePostureProviderListResponseSchema,
    SentinelOnePostureProviderResponse: SentinelOnePostureProviderResponseSchema,
    SentinelOnePostureProviderUpdateRequest: SentinelOnePostureProviderUpdateRequestSchema,
  })
  .get('/sentinelone_posture_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: SentinelonePostureProvidersModel.PortalAPISentinelOnePostureProviderControllerIndexQuery,
    response: {
      200: 'SentinelOnePostureProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Posture Providers'],
      summary: 'List SentinelOne posture providers',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.index',
    },
  })
  .get('/sentinelone_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      SentinelonePostureProvidersModel.PortalAPISentinelOnePostureProviderControllerShowParams,
    response: {
      200: 'SentinelOnePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Posture Providers'],
      summary: 'Show a SentinelOne posture provider',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.show',
    },
  })
  .put('/sentinelone_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      SentinelonePostureProvidersModel.PortalAPISentinelOnePostureProviderControllerUpdateParams,
    body: 'SentinelOnePostureProviderUpdateRequest',
    response: {
      200: 'SentinelOnePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Posture Providers'],
      summary: 'Update a SentinelOne posture provider',
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.update',
    },
  })
  .delete('/sentinelone_posture_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      SentinelonePostureProvidersModel.PortalAPISentinelOnePostureProviderControllerDeleteParams,
    response: {
      200: 'SentinelOnePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Posture Providers'],
      summary: 'Delete a SentinelOne posture provider',
      description:
        'Deletes a SentinelOne posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled SentinelOne\nprovider is left, `sentinelone.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.delete',
    },
  })
  .patch('/sentinelone_posture_providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      SentinelonePostureProvidersModel.PortalAPISentinelOnePostureProviderControllerUpdate2Params,
    body: 'SentinelOnePostureProviderUpdateRequest',
    response: {
      200: 'SentinelOnePostureProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['SentinelOne Posture Providers'],
      summary: 'Update a SentinelOne posture provider',
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      operationId: 'PortalAPI.SentinelOnePostureProviderController.update (2)',
    },
  })
